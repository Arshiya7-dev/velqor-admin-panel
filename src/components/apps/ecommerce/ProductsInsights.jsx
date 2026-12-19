'use client'

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import useProductsStore from "@/stores/useProductsStore";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import PushPinOutlinedIcon from "@mui/icons-material/PushPinOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, } from "recharts";

const cardSx = {
    minWidth: 0,
    height: "100%",
    p: 2.5,
    borderRadius: "20px",
    bgcolor: "background.paper",
    border: "1px solid",
    borderColor: "divider",
    ".dark &": {
        bgcolor: "#171A22",
        borderColor: "#292D38",
    },
};

const categories = [
    { name: "Home & Living", color: "#A78BFA" },
    { name: "Audio", color: "#6366F1" },
    { name: "Wearables", color: "#2DD4BF" },
    { name: "Footwear", color: "#FBBF24" },
    { name: "Other", color: "#F472B6" },
];

const recentActivities = [
    {
        id: 1,
        icon: PushPinOutlinedIcon,
        color: "#A78BFA",
        background: "rgba(167,139,250,0.13)",
        description: (
            <>
                <strong>Maya Okafor</strong> changed the price of{" "}
                <strong>Pulse Smartwatch S2</strong> to $299.00
            </>
        ),
        date: "Today, 09:42",
    },
    {
        id: 2,
        icon: LocalShippingOutlinedIcon,
        color: "#4ADE80",
        background: "rgba(74,222,128,0.12)",
        description: (
            <>
                <strong>120 units</strong> of Lumen Desk Lamp received at
                Austin warehouse
            </>
        ),
        date: "Today, 07:15",
    },
    {
        id: 3,
        icon: EditNoteOutlinedIcon,
        color: "#9CA3AF",
        background: "rgba(156,163,175,0.12)",
        description: (
            <>
                <strong>Terra Linen Throw</strong> saved as a draft by{" "}
                <strong>Lena Schmidt</strong>
            </>
        ),
        date: "Oct 02, 16:08",
    },
    {
        id: 4,
        icon: StorefrontOutlinedIcon,
        color: "#FBBF24",
        background: "rgba(251,191,36,0.12)",
        description: (
            <>
                <strong>Daniel Kim</strong> archived 3 seasonal products
            </>
        ),
        date: "Oct 01, 11:30",
    },
];

const tooltipSx = {
    backgroundColor: "var(--mui-palette-background-paper)",
    border: "1px solid var(--mui-palette-divider)",
    borderRadius: 10,
    color: "var(--mui-palette-text-primary)",
    fontSize: 12,
};

function CardHeading({ title, subtitle, action }) {
    return (
        <Stack
            direction="row"
            sx={{
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 1,
                mb: 2.5,
            }}
        >
            <Box sx={{ minWidth: 0 }}>
                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 15,
                        fontWeight: 600,
                    }}
                >
                    {title}
                </Typography>

                <Typography
                    sx={{
                        mt: 0.6,
                        color: "text.secondary",
                        fontSize: 11,
                        lineHeight: 1.5,
                    }}
                >
                    {subtitle}
                </Typography>
            </Box>

            {action}
        </Stack>
    );
}

function SalesByCategory({ products }) {
    const salesData = useMemo(() => {
        const totals = {
            "Home & Living": 0,
            Audio: 0,
            Wearables: 0,
            Footwear: 0,
            Other: 0,
        };

        products.forEach((product) => {
            const sold = Math.max(0, Number(product.sold) || 0);
            const category = product.category;

            if (Object.prototype.hasOwnProperty.call(totals, category)) {
                totals[category] += sold;
            } else {
                totals.Other += sold;
            }
        });

        return categories.map((item) => ({
            name: item.name,
            value: totals[item.name],
            color: item.color,
        }));
    }, [products]);

    const totalSold = salesData.reduce(
        (total, item) => total + item.value,
        0
    );

    const formatNumber = (value) =>
        value.toLocaleString("en-US");

    const chartData = salesData.filter((item) => item.value > 0);

    return (
        <Box sx={cardSx}>
            <CardHeading
                title="Sales by category"
                subtitle="Share of units sold · Oct 2026"
            />

            <Box
                sx={{
                    position: "relative",
                    width: "100%",
                    height: 190,
                }}
            >
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={62}
                            outerRadius={84}
                            paddingAngle={3}
                            stroke="none"
                        >
                            {chartData.map((item) => (
                                <Cell
                                    key={item.name}
                                    fill={item.color}
                                />
                            ))}
                        </Pie>

                        <Tooltip
                            formatter={(value, name) => [
                                `${formatNumber(Number(value))} units`,
                                name,
                            ]}
                            contentStyle={tooltipSx}
                        />
                    </PieChart>
                </ResponsiveContainer>

                <Stack
                    sx={{
                        position: "absolute",
                        inset: 0,
                        alignItems: "center",
                        justifyContent: "center",
                        pointerEvents: "none",
                    }}
                >
                    <Typography
                        sx={{
                            color: "text.primary",
                            fontSize: 23,
                            fontWeight: 700,
                            lineHeight: 1.2,
                        }}
                    >
                        {formatNumber(totalSold)}
                    </Typography>

                    <Typography
                        sx={{
                            mt: 0.5,
                            color: "text.secondary",
                            fontSize: 11,
                        }}
                    >
                        Units sold
                    </Typography>
                </Stack>
            </Box>

            <Stack spacing={1.4} sx={{ mt: 1 }}>
                {salesData.map((item) => {
                    const percentage = totalSold > 0
                        ? (item.value / totalSold) * 100
                        : 0;

                    return (
                        <Stack
                            key={item.name}
                            direction="row"
                            sx={{
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 1,
                            }}
                        >
                            <Stack
                                direction="row"
                                sx={{
                                    alignItems: "center",
                                    gap: 1,
                                    minWidth: 0,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 8,
                                        height: 8,
                                        flexShrink: 0,
                                        borderRadius: "50%",
                                        bgcolor: item.color,
                                    }}
                                />

                                <Typography
                                    sx={{
                                        color: "text.secondary",
                                        fontSize: 11,
                                    }}
                                >
                                    {item.name}
                                </Typography>
                            </Stack>

                            <Typography
                                sx={{
                                    color: "text.primary",
                                    fontSize: 11,
                                    fontWeight: 600,
                                    whiteSpace: "nowrap",
                                }}
                            >
                                {percentage.toFixed(1)}%
                            </Typography>
                        </Stack>
                    );
                })}
            </Stack>
        </Box>
    );
}

function StockAlertIcon({ index }) {
    const isLast = index === 3;
    const isOutOfStock = index === 0;
    const color = isLast ? "#FBBF24" : "#F87171";

    const OverlayIcon = isOutOfStock
        ? CloseRoundedIcon
        : RemoveRoundedIcon;

    return (
        <Box
            sx={{
                width: 38,
                height: 38,
                flexShrink: 0,
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "11px",
                bgcolor: isLast
                    ? "rgba(251,191,36,0.10)"
                    : "rgba(248,113,113,0.10)",
                color,
            }}
        >
            <Inventory2OutlinedIcon sx={{ fontSize: 21 }} />

            <Box
                sx={{
                    position: "absolute",
                    right: 3,
                    top: 3,
                    width: 13,
                    height: 13,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    bgcolor: "background.paper",
                    ".dark &": {
                        bgcolor: "#171A22",
                    },
                }}
            >
                <OverlayIcon sx={{ fontSize: 12 }} />
            </Box>
        </Box>
    );
}

function StockAlerts({ products }) {
    const router = useRouter();

    const lowStockProducts = useMemo(() => {
        return products
            .filter((product) =>
                product.status === "Active" &&
                Number(product.stock) <= 12
            )
            .sort((a, b) => Number(a.stock) - Number(b.stock))
            .slice(0, 4);
    }, [products]);

    return (
        <Box
            sx={{
                ...cardSx,
                p: { xs: 2.5, md: 3.5 },
                display: "flex",
                flexDirection: "column",
                minHeight: 390,
            }}
        >
            <CardHeading
                title="Stock alerts"
                subtitle="Products below their reorder point"
                action={
                    <Chip
                        label={`${lowStockProducts.length} items`}
                        size="small"
                        sx={{
                            height: 27,
                            color: "#DC2626",
                            bgcolor: "#FEE2E2",
                            fontSize: 11,
                            fontWeight: 600,
                            borderRadius: "8px",
                            ".dark &": {
                                color: "#FCA5A5",
                                bgcolor: "rgba(248,113,113,0.12)",
                            },
                        }}
                    />
                }
            />

            <Stack
                sx={{
                    flex: 1,
                    justifyContent: "space-between",
                    gap: 2,
                }}
            >
                {lowStockProducts.length > 0 ? (
                    lowStockProducts.map((product, index) => (
                        <Box
                            key={`${product.id}-${product.sku}`}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                                minWidth: 0,
                            }}
                        >
                            <StockAlertIcon index={index} />

                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Typography
                                    sx={{
                                        color: "text.primary",
                                        fontSize: 12.5,
                                        fontWeight: 600,
                                        lineHeight: 1.5,
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {product.name}
                                </Typography>

                                <Typography
                                    sx={{
                                        mt: 0.6,
                                        color: Number(product.stock) === 0
                                            ? "error.main"
                                            : "text.secondary",
                                        fontSize: 11.5,
                                    }}
                                >
                                    {Number(product.stock) === 0
                                        ? "Sold out"
                                        : `${product.stock} left`}
                                </Typography>
                            </Box>

                            <Button
                                variant={index === 0 ? "contained" : "outlined"}
                                onClick={() =>
                                    router.push(
                                        `/apps/ecommerce/products/${product.id}`
                                    )
                                }
                                sx={{
                                    minWidth: 0,
                                    px: 1.6,
                                    py: 0.8,
                                    borderRadius: "9px",
                                    textTransform: "none",
                                    whiteSpace: "nowrap",
                                    fontSize: 11,
                                    fontWeight: 600,
                                    ...(index === 0
                                        ? {
                                            color: "#171A22",
                                            bgcolor: "#A78BFA",
                                            "&:hover": {
                                                bgcolor: "#B9A3FC",
                                            },
                                        }
                                        : {
                                            color: "text.primary",
                                            borderColor: "divider",
                                            "&:hover": {
                                                borderColor: "#A78BFA",
                                                bgcolor: "rgba(167,139,250,0.08)",
                                            },
                                        }),
                                }}
                            >
                                Reorder
                            </Button>
                        </Box>
                    ))
                ) : (
                    <Typography
                        sx={{
                            py: 5,
                            color: "text.secondary",
                            fontSize: 13,
                            textAlign: "center",
                        }}
                    >
                        No low-stock products.
                    </Typography>
                )}
            </Stack>
        </Box>
    );
}

function RecentActivity() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Box
                sx={{
                    ...cardSx,
                    p: { xs: 2.5, md: 3.5 },
                    display: "flex",
                    flexDirection: "column",
                    minHeight: 390,
                }}
            >
                <CardHeading
                    title="Recent activity"
                    subtitle="Catalogue changes by your team"
                    action={
                        <Button
                            onClick={() => setOpen(true)}
                            sx={{
                                minWidth: 0,
                                px: 1.5,
                                py: 0.7,
                                borderRadius: "9px",
                                color: "primary.main",
                                bgcolor: "action.hover",
                                fontSize: 11,
                                fontWeight: 600,
                                textTransform: "none",
                                "&:hover": {
                                    bgcolor: "action.selected",
                                },
                            }}
                        >
                            View All
                        </Button>
                    }
                />

                <Stack
                    sx={{
                        flex: 1,
                        justifyContent: "space-between",
                        gap: 2,
                    }}
                >
                    {recentActivities.map((activity) => {
                        const ActivityIcon = activity.icon;

                        return (
                            <Stack
                                key={activity.id}
                                direction="row"
                                sx={{
                                    alignItems: "flex-start",
                                    gap: 1.6,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 42,
                                        height: 42,
                                        flexShrink: 0,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        borderRadius: "50%",
                                        color: activity.color,
                                        bgcolor: activity.background,
                                    }}
                                >
                                    <ActivityIcon sx={{ fontSize: 21 }} />
                                </Box>

                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Typography
                                        component="div"
                                        sx={{
                                            color: "text.secondary",
                                            fontSize: 12,
                                            lineHeight: 1.8,
                                            "& strong": {
                                                color: "text.primary",
                                                fontWeight: 600,
                                            },
                                        }}
                                    >
                                        {activity.description}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            mt: 0.7,
                                            color: "text.disabled",
                                            fontSize: 11,
                                        }}
                                    >
                                        {activity.date}
                                    </Typography>
                                </Box>
                            </Stack>
                        );
                    })}
                </Stack>
            </Box>

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="sm"
                slotProps={{
                    paper: {
                        sx: {
                            bgcolor: "background.paper",
                            color: "text.primary",
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: "18px",
                            ".dark &": {
                                bgcolor: "#171A22",
                                borderColor: "#303440",
                            },
                        },
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: 16,
                        fontWeight: 600,
                        color: "text.primary",
                    }}
                >
                    Recent activity

                    <IconButton
                        onClick={() => setOpen(false)}
                        size="small"
                        sx={{ color: "text.secondary" }}
                    >
                        <CloseRoundedIcon />
                    </IconButton>
                </DialogTitle>

                <DialogContent
                    dividers
                    sx={{
                        borderColor: "divider",
                    }}
                >
                    <Stack spacing={2.2}>
                        {recentActivities.map((activity) => {
                            const ActivityIcon = activity.icon;

                            return (
                                <Stack
                                    key={activity.id}
                                    direction="row"
                                    sx={{
                                        alignItems: "flex-start",
                                        gap: 1.5,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 38,
                                            height: 38,
                                            flexShrink: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            borderRadius: "50%",
                                            color: activity.color,
                                            bgcolor: activity.background,
                                        }}
                                    >
                                        <ActivityIcon />
                                    </Box>

                                    <Box>
                                        <Typography
                                            component="div"
                                            sx={{
                                                color: "text.secondary",
                                                fontSize: 12,
                                                lineHeight: 1.7,
                                                "& strong": {
                                                    color: "text.primary",
                                                },
                                            }}
                                        >
                                            {activity.description}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                mt: 0.5,
                                                color: "text.disabled",
                                                fontSize: 10,
                                            }}
                                        >
                                            {activity.date}
                                        </Typography>
                                    </Box>
                                </Stack>
                            );
                        })}
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ px: 2.5, py: 1.5 }}>
                    <Button
                        onClick={() => setOpen(false)}
                        sx={{
                            color: "primary.main",
                            textTransform: "none",
                        }}
                    >
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default function ProductsInsights() {
    const products = useProductsStore((state) => state.products);

    return (
        <Box
            sx={{
                mt: 2.5,
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    lg: "repeat(3, minmax(0, 1fr))",
                },
                gap: 2.5,
                alignItems: "stretch",
            }}
        >
            <SalesByCategory products={products} />
            <StockAlerts products={products} />
            <RecentActivity />
        </Box>
    )
}