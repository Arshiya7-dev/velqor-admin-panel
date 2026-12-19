'use client';

import { useState } from "react";
import { Alert, Box, Button, LinearProgress, Snackbar, Typography, } from "@mui/material";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import KeyboardReturnOutlinedIcon from "@mui/icons-material/KeyboardReturnOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, } from "recharts";

const weeklyData = [
    { day: "Oct 8", orders: 42 },
    { day: "Oct 9", orders: 51 },
    { day: "Oct 10", orders: 58 },
    { day: "Oct 11", orders: 47 },
    { day: "Oct 12", orders: 63 },
    { day: "Oct 13", orders: 69 },
    { day: "Oct 14", orders: 82 },
];

const monthlyData = [
    { day: "Week 1", orders: 310 },
    { day: "Week 2", orders: 356 },
    { day: "Week 3", orders: 389 },
    { day: "Week 4", orders: 412 },
];

const salesChannels = [
    {
        name: "Online store",
        amount: "$268.4k",
        percentage: 65,
        color: "#60A5FA",
        background: "rgba(59, 130, 246, 0.14)",
        Icon: LanguageOutlinedIcon,
    },
    {
        name: "Marketplace",
        amount: "$86.7k",
        percentage: 21,
        color: "#A78BFA",
        background: "rgba(139, 92, 246, 0.14)",
        Icon: StorefrontOutlinedIcon,
    },
    {
        name: "Kovra POS",
        amount: "$45.4k",
        percentage: 11,
        color: "#4ADE80",
        background: "rgba(34, 197, 94, 0.14)",
        Icon: DevicesOutlinedIcon,
    },
    {
        name: "Social shop",
        amount: "$12.4k",
        percentage: 3,
        color: "#F472B6",
        background: "rgba(236, 72, 153, 0.14)",
        Icon: ShareOutlinedIcon,
    },
];

const attentionItems = [
    {
        title: "Awaiting payment",
        description: "64 orders have been unpaid for over 24 hours",
        action: "Send reminders",
        color: "#FBBF24",
        background: "rgba(245, 158, 11, 0.10)",
        border: "rgba(245, 158, 11, 0.20)",
        Icon: AccessTimeOutlinedIcon,
    },
    {
        title: "Delayed shipments",
        description: "12 orders are past their 48-hour dispatch target",
        action: "View orders",
        color: "#F87171",
        background: "rgba(239, 68, 68, 0.10)",
        border: "rgba(239, 68, 68, 0.20)",
        Icon: LocalShippingOutlinedIcon,
    },
    {
        title: "Return requests",
        description: "5 customers asked to return items this week",
        action: "Review",
        color: "#60A5FA",
        background: "rgba(59, 130, 246, 0.10)",
        border: "rgba(59, 130, 246, 0.20)",
        Icon: KeyboardReturnOutlinedIcon,
    },
];

const cardStyle = {
    height: "100%",
    minWidth: 0,
    minHeight: 430,
    p: { xs: 2.5, md: 3 },
    borderRadius: "24px",
    bgcolor: "background.paper",
    color: "text.primary",
    border: "1px solid",
    borderColor: "divider",
    display: "flex",
    flexDirection: "column",
    ".dark &": {
        bgcolor: "#171A22",
        borderColor: "#292D38",
    },
};

const titleStyle = {
    color: "text.primary",
    fontSize: { xs: 18, md: 20 },
    fontWeight: 700,
    lineHeight: 1.4,
};

const subtitleStyle = {
    color: "text.secondary",
    fontSize: 13,
    mt: 0.5,
};

const chartTooltipSx = {
    backgroundColor: "background.paper",
    border: "1px solid",
    borderColor: "divider",
    borderRadius: "10px",
    color: "text.primary",
    fontSize: 12,
    ".dark &": {
        backgroundColor: "#252B36",
        borderColor: "#394150",
        color: "#FFFFFF",
    },
};

export default function OrdersOverview() {
    const [period, setPeriod] = useState("week");
    const [snackbar, setSnackbar] = useState("");

    const chartData = period === "week" ? weeklyData : monthlyData;

    const chartSubtitle =
        period === "week"
            ? "Oct 8 – Oct 14 · 412 orders"
            : "October 2026 · Monthly overview";

    const handleAction = (action) => {
        setSnackbar(`${action} action is ready to connect.`);
    };

    return (
        <>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        lg: "repeat(3, minmax(0, 1fr))",
                    },
                    gap: 2.5,
                    mt: "20px",
                    mb: 3,
                    alignItems: "stretch",
                }}
            >
                <Box sx={cardStyle}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            gap: 1,
                        }}
                    >
                        <Box>
                            <Typography sx={titleStyle}>
                                Orders this week
                            </Typography>

                            <Typography sx={subtitleStyle}>
                                {chartSubtitle}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                p: 0.5,
                                borderRadius: "10px",
                                bgcolor: "#F1F5F9",
                                gap: 0.5,
                                flexShrink: 0,
                                ".dark &": {
                                    bgcolor: "#222733",
                                },
                            }}
                        >
                            {["week", "month"].map((item) => (
                                <Button
                                    key={item}
                                    onClick={() => setPeriod(item)}
                                    sx={{
                                        minWidth: 0,
                                        px: 1.4,
                                        py: 0.7,
                                        borderRadius: "7px",
                                        textTransform: "capitalize",
                                        fontSize: 12,
                                        fontWeight: 600,
                                        color:
                                            period === item
                                                ? "#FFFFFF"
                                                : "text.secondary",
                                        bgcolor:
                                            period === item
                                                ? "#3B82F6"
                                                : "transparent",
                                        "&:hover": {
                                            bgcolor:
                                                period === item
                                                    ? "#2563EB"
                                                    : "action.hover",
                                        },
                                        ".dark &": {
                                            color:
                                                period === item
                                                    ? "#FFFFFF"
                                                    : "#8993A4",
                                            "&:hover": {
                                                bgcolor:
                                                    period === item
                                                        ? "#2563EB"
                                                        : "#303746",
                                            },
                                        },
                                    }}
                                >
                                    {item}
                                </Button>
                            ))}
                        </Box>
                    </Box>

                    <Box sx={{ flex: 1, minHeight: 280, mt: 3 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={chartData}
                                margin={{ top: 10, right: 4, left: -22, bottom: 0 }}
                                barCategoryGap="28%"
                            >
                                <CartesianGrid
                                    vertical={false}
                                    stroke="var(--mui-palette-divider)"
                                    strokeDasharray="4 5"
                                />

                                <XAxis
                                    dataKey="day"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{
                                        fill: "var(--mui-palette-text-secondary)",
                                        fontSize: 11,
                                    }}
                                    dy={12}
                                />

                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{
                                        fill: "var(--mui-palette-text-secondary)",
                                        fontSize: 11,
                                    }}
                                    allowDecimals={false}
                                />

                                <Tooltip
                                    cursor={{
                                        fill: "var(--mui-palette-action-hover)",
                                    }}
                                    contentStyle={chartTooltipSx}
                                    labelStyle={{
                                        color: "var(--mui-palette-text-secondary)",
                                    }}
                                />

                                <Bar
                                    dataKey="orders"
                                    name="Orders"
                                    fill="#3B82F6"
                                    radius={[6, 6, 0, 0]}
                                    maxBarSize={34}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </Box>
                </Box>

                <Box sx={cardStyle}>
                    <Box>
                        <Typography sx={titleStyle}>
                            Sales channels
                        </Typography>

                        <Typography sx={subtitleStyle}>
                            Share of revenue in this period
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-around",
                            flex: 1,
                            gap: 2.5,
                            mt: 2.5,
                        }}
                    >
                        {salesChannels.map((channel) => {
                            const Icon = channel.Icon;

                            return (
                                <Box key={channel.name}>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            gap: 1,
                                            mb: 1.3,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 1.4,
                                                minWidth: 0,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 42,
                                                    height: 42,
                                                    borderRadius: "12px",
                                                    bgcolor: channel.background,
                                                    color: channel.color,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    flexShrink: 0,
                                                }}
                                            >
                                                <Icon sx={{ fontSize: 23 }} />
                                            </Box>

                                            <Typography
                                                sx={{
                                                    color: "text.primary",
                                                    fontSize: 13,
                                                    fontWeight: 600,
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                {channel.name}
                                            </Typography>
                                        </Box>

                                        <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                                            <Typography
                                                sx={{
                                                    color: "text.primary",
                                                    fontSize: 14,
                                                    fontWeight: 700,
                                                }}
                                            >
                                                {channel.amount}
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    color: channel.color,
                                                    fontSize: 12,
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {channel.percentage}%
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <LinearProgress
                                        variant="determinate"
                                        value={channel.percentage}
                                        sx={{
                                            height: 7,
                                            borderRadius: 10,
                                            bgcolor: "#E2E8F0",
                                            ".dark &": {
                                                bgcolor: "#2B303B",
                                            },
                                            "& .MuiLinearProgress-bar": {
                                                borderRadius: 10,
                                                bgcolor: channel.color,
                                            },
                                        }}
                                    />
                                </Box>
                            );
                        })}
                    </Box>
                </Box>

                <Box sx={cardStyle}>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            justifyContent: "space-between",
                            gap: 1,
                        }}
                    >
                        <Box>
                            <Typography sx={titleStyle}>
                                Needs attention
                            </Typography>

                            <Typography sx={subtitleStyle}>
                                Orders that need action today
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                px: 1.3,
                                py: 0.7,
                                borderRadius: "9px",
                                bgcolor: "rgba(239, 68, 68, 0.10)",
                                color: "#DC2626",
                                fontSize: 12,
                                fontWeight: 700,
                                whiteSpace: "nowrap",
                                ".dark &": {
                                    bgcolor: "rgba(239, 68, 68, 0.15)",
                                    color: "#F87171",
                                },
                            }}
                        >
                            3 issues
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            flex: 1,
                            justifyContent: "space-around",
                            gap: 1.5,
                            mt: 2.5,
                        }}
                    >
                        {attentionItems.map((item) => {
                            const Icon = item.Icon;

                            return (
                                <Box
                                    key={item.title}
                                    sx={{
                                        p: 2,
                                        borderRadius: "15px",
                                        bgcolor: item.background,
                                        border: `1px solid ${item.border}`,
                                        display: "flex",
                                        gap: 1.5,
                                        alignItems: "flex-start",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 42,
                                            height: 42,
                                            borderRadius: "11px",
                                            bgcolor: "rgba(15, 23, 42, 0.08)",
                                            color: item.color,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                            ".dark &": {
                                                bgcolor: "rgba(15, 23, 42, 0.28)",
                                            },
                                        }}
                                    >
                                        <Icon sx={{ fontSize: 23 }} />
                                    </Box>

                                    <Box sx={{ flex: 1, minWidth: 0 }}>
                                        <Typography
                                            sx={{
                                                color: "text.primary",
                                                fontSize: 14,
                                                fontWeight: 700,
                                                mb: 0.6,
                                            }}
                                        >
                                            {item.title}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                color: "text.secondary",
                                                fontSize: 12,
                                                lineHeight: 1.6,
                                                mb: 1.2,
                                            }}
                                        >
                                            {item.description}
                                        </Typography>

                                        <Button
                                            onClick={() => handleAction(item.action)}
                                            endIcon={
                                                <ArrowForwardRoundedIcon
                                                    sx={{ fontSize: "16px !important" }}
                                                />
                                            }
                                            sx={{
                                                p: 0,
                                                minWidth: 0,
                                                color: item.color,
                                                fontSize: 12,
                                                fontWeight: 700,
                                                textTransform: "none",
                                                "&:hover": {
                                                    bgcolor: "transparent",
                                                    opacity: 0.8,
                                                },
                                            }}
                                        >
                                            {item.action}
                                        </Button>
                                    </Box>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
            </Box>

            <Snackbar
                open={Boolean(snackbar)}
                autoHideDuration={3000}
                onClose={() => setSnackbar("")}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert
                    severity="info"
                    variant="filled"
                    onClose={() => setSnackbar("")}
                >
                    {snackbar}
                </Alert>
            </Snackbar>
        </>
    )
}
