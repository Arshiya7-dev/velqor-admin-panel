import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import InventoryOutlinedIcon from "@mui/icons-material/InventoryOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import RemoveShoppingCartOutlinedIcon from "@mui/icons-material/RemoveShoppingCartOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const stats = [
    {
        title: "Total products",
        value: "248",
        trend: "5.1%",
        comparison: "12 added in Oct",
        positive: true,
        icon: <Inventory2OutlinedIcon />,
        accent: "#818CF8",
        iconBg: "rgba(129, 140, 248, 0.13)",
    },
    {
        title: "Active listings",
        value: "212",
        trend: "4.2%",
        comparison: "vs last month",
        positive: true,
        icon: <VerifiedOutlinedIcon />,
        accent: "#34D399",
        iconBg: "rgba(52, 211, 153, 0.13)",
    },
    {
        title: "Low stock",
        value: "14",
        trend: "+3",
        comparison: "since last week",
        positive: false,
        icon: <WarningAmberOutlinedIcon />,
        accent: "#FBBF24",
        iconBg: "rgba(251, 191, 36, 0.13)",
    },
    {
        title: "Out of stock",
        value: "9",
        trend: "−2",
        comparison: "vs last month",
        positive: true,
        icon: <RemoveShoppingCartOutlinedIcon />,
        accent: "#F87171",
        iconBg: "rgba(248, 113, 113, 0.13)",
    },
];

const inventoryBars = [28, 38, 35, 48, 52, 58, 65, 60, 75, 88, 100];

function TrendBadge({ value, positive }) {
    return (
        <Box
            sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.5,
                px: 1,
                py: 0.4,
                borderRadius: 1.5,
                bgcolor: positive
                    ? "rgba(22, 163, 74, 0.13)"
                    : "rgba(239, 68, 68, 0.13)",
            }}
        >
            {positive ? (
                <TrendingUpIcon
                    sx={{ fontSize: 14, color: "#4ADE80" }}
                />
            ) : (
                <TrendingUpIcon
                    sx={{ fontSize: 14, color: "#F87171" }}
                />
            )}

            <Typography
                sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: positive ? "#4ADE80" : "#F87171",
                }}
            >
                {value}
            </Typography>
        </Box>
    );
}

function InventoryValueCard() {
    return (
        <Box
            component="article"
            sx={{
                minWidth: 0,
                minHeight: 220,
                p: 3,
                borderRadius: "20px",
                bgcolor: "#171A22",
                border: "1px solid",
                borderColor: "rgba(148, 163, 184, 0.12)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
            }}
        >
            <Stack
                direction="row"
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 1,
                }}
            >
                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        gap: 1.5,
                    }}
                >
                    <Avatar
                        sx={{
                            width: 42,
                            height: 42,
                            bgcolor: "rgba(96, 165, 250, 0.13)",
                            color: "#60A5FA",
                            borderRadius: 2.5,
                        }}
                    >
                        <InventoryOutlinedIcon />
                    </Avatar>

                    <Typography
                        sx={{
                            fontSize: 14,
                            fontWeight: 600,
                            color: "#F1F5F9",
                        }}
                    >
                        Inventory value
                    </Typography>
                </Stack>

                <Box
                    sx={{
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 5,
                        bgcolor: "rgba(22, 163, 74, 0.13)",
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#4ADE80",
                        }}
                    >
                        Live
                    </Typography>
                </Box>
            </Stack>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                sx={{
                    justifyContent: "space-between",
                    alignItems: {
                        xs: "flex-start",
                        sm: "flex-end",
                    },
                    gap: 2,
                    mt: 3,
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            fontSize: { xs: 28, sm: 32 },
                            fontWeight: 700,
                            letterSpacing: "-1px",
                            color: "#F1F5F9",
                        }}
                    >
                        $612,480
                    </Typography>

                    <Typography
                        sx={{
                            mt: 0.5,
                            fontSize: 12,
                            color: "#94A3B8",
                            lineHeight: 1.6,
                        }}
                    >
                        Across 248 products in
                        <br />
                        6 warehouses
                    </Typography>
                </Box>

                <Stack
                    direction="row"
                    sx={{
                        height: 48,
                        alignItems: "flex-end",
                        gap: "5px",
                    }}
                >
                    {inventoryBars.map((height, index) => (
                        <Box
                            key={index}
                            sx={{
                                width: 7,
                                height: `${height}%`,
                                borderRadius: "5px",
                                bgcolor: "#60A5FA",
                                opacity:
                                    0.45 +
                                    (index / inventoryBars.length) * 0.55,
                            }}
                        />
                    ))}
                </Stack>
            </Stack>
        </Box>
    );
}

function StatCard({ stat }) {
    return (
        <Box
            component="article"
            sx={{
                minWidth: 0,
                minHeight: 220,
                p: 3,
                borderRadius: "20px",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(148, 163, 184, 0.12)",
                },
            }}
        >
            <Stack
                direction="row"
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Avatar
                    sx={{
                        width: 42,
                        height: 42,
                        bgcolor: stat.iconBg,
                        color: stat.accent,
                        borderRadius: 2.5,
                    }}
                >
                    {stat.icon}
                </Avatar>
            </Stack>

            <Box sx={{ mt: 1 }}>
                <Typography
                    sx={{
                        fontSize: 13,
                        color: "text.secondary",
                        fontWeight: 500,
                    }}
                >
                    {stat.title}
                </Typography>

                <Typography
                    sx={{
                        mt: 1.5,
                        fontSize: 32,
                        fontWeight: 700,
                        letterSpacing: "-1px",
                        color: "text.primary",
                    }}
                >
                    {stat.value}
                </Typography>
            </Box>

            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                    mt: 1,
                }}
            >
                <TrendBadge
                    value={stat.trend}
                    positive={stat.positive}
                />

                <Typography
                    sx={{
                        fontSize: 11,
                        color: "text.secondary",
                    }}
                >
                    {stat.comparison}
                </Typography>
            </Stack>
        </Box>
    );
}

export default function ProductsStats() {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                    lg: "minmax(0, 1.8fr) repeat(4, minmax(0, 1fr))",
                },
                gap: 2.5,
                mb: 3,
            }}
        >
            <InventoryValueCard />

            {stats.map((stat) => (
                <StatCard key={stat.title} stat={stat} />
            ))}
        </Box>
    )
}