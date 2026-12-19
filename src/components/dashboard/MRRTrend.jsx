'use client'

import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, } from "recharts";

const chartData = {
    "3M": [
        { month: "Sep", revenue: 266 },
        { month: "Oct", revenue: 273 },
        { month: "Nov", revenue: 285 },
    ],
    "6M": [
        { month: "Jun", revenue: 253 },
        { month: "Jul", revenue: 258 },
        { month: "Aug", revenue: 262 },
        { month: "Sep", revenue: 266 },
        { month: "Oct", revenue: 273 },
        { month: "Nov", revenue: 285 },
    ],
    "12M": [
        { month: "Dec", revenue: 245 },
        { month: "Jan", revenue: 247 },
        { month: "Feb", revenue: 249 },
        { month: "Mar", revenue: 250 },
        { month: "Apr", revenue: 251 },
        { month: "May", revenue: 252 },
        { month: "Jun", revenue: 253 },
        { month: "Jul", revenue: 258 },
        { month: "Aug", revenue: 262 },
        { month: "Sep", revenue: 266 },
        { month: "Oct", revenue: 273 },
        { month: "Nov", revenue: 285 },
    ],
};

const plans = [
    {
        name: "Scale",
        revenue: "$101.2K",
        subscribers: "1,102 subs",
        color: "#5288F5",
    },
    {
        name: "Growth",
        revenue: "$96.9K",
        subscribers: "1,488 subs",
        color: "#35B58B",
    },
    {
        name: "Enterprise",
        revenue: "$48.5K",
        subscribers: "280 subs",
        color: "#E9AD35",
    },
    {
        name: "Starter",
        revenue: "$38.4K",
        subscribers: "612 subs",
        color: "#D98ABF",
    },
];

function RevenueTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;

    return (
        <Box
            sx={{
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                px: 1.5,
                py: 1,
                boxShadow: 3,

                ".dark &": {
                    bgcolor: "#202634",
                    borderColor: "#354052",
                },
            }}
        >
            <Typography
                sx={{
                    fontSize: 12,
                    color: "text.secondary",
                }}
            >
                {label}
            </Typography>

            <Typography
                sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "text.primary",
                }}
            >
                ${payload[0].value}K
            </Typography>
        </Box>
    )
}

export default function MRRTrend() {
    const [range, setRange] = useState("3M");

    const handleRangeChange = (event, newRange) => {
        if (newRange !== null) {
            setRange(newRange);
        }
    }

    return (
        <Box
            component="section"
            sx={{
                minWidth: 0,
                p: { xs: 2.5, md: 3.5 },
                borderRadius: "24px",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                color: "text.primary",

                ".dark &": {
                    bgcolor: "#141720",
                    borderColor: "rgba(255,255,255,0.035)",
                },
            }}
        >
            <Stack
                direction="row"
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 2,
                    mb: 3,
                    flexWrap: "wrap",
                }}
            >
                <Typography
                    sx={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: "text.primary",
                    }}
                >
                    MRR trend
                </Typography>

                <ToggleButtonGroup
                    exclusive
                    value={range}
                    onChange={handleRangeChange}
                    size="small"
                    sx={{
                        bgcolor: "action.hover",
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: "30px",
                        p: 0.4,

                        "& .MuiToggleButtonGroup-grouped": {
                            border: 0,
                            borderRadius: "20px !important",
                            mx: 0.2,
                            px: 1.5,
                            py: 0.5,
                            color: "text.secondary",
                            fontSize: 12,
                            textTransform: "none",
                        },

                        "& .MuiToggleButton-root.Mui-selected": {
                            bgcolor: "background.paper",
                            color: "primary.main",

                            ".dark &": {
                                bgcolor: "#111722",
                                color: "#FFFFFF",
                            },
                        },

                        "& .MuiToggleButton-root.Mui-selected:hover": {
                            bgcolor: "action.selected",
                        },
                    }}
                >
                    <ToggleButton value="3M">3M</ToggleButton>
                    <ToggleButton value="6M">6M</ToggleButton>
                    <ToggleButton value="12M">12M</ToggleButton>
                </ToggleButtonGroup>
            </Stack>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "0.75fr 1.6fr",
                    },
                    alignItems: "center",
                    gap: { xs: 3, md: 2 },
                }}
            >
                <Stack spacing={1}>
                    <Typography
                        sx={{
                            fontSize: { xs: 36, md: 42 },
                            fontWeight: 700,
                            letterSpacing: "-1.5px",
                            color: "text.primary",
                        }}
                    >
                        $284.9K
                    </Typography>

                    <Box
                        sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            width: "fit-content",
                            px: 1,
                            py: 0.4,
                            borderRadius: "20px",
                            bgcolor: "rgba(53,181,139,0.13)",
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: 12,
                                fontWeight: 700,
                                color: "#169B70",
                                ".dark &": {
                                    color: "#69D6B0",
                                },
                            }}
                        >
                            ↗ 34.4%
                        </Typography>
                    </Box>

                    <Typography
                        sx={{
                            fontSize: 13,
                            color: "text.secondary",
                        }}
                    >
                        since December 2025
                    </Typography>
                </Stack>

                <Box sx={{ width: "100%", height: 280, minWidth: 0 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={chartData[range]}
                            margin={{
                                top: 10,
                                right: 4,
                                left: 0,
                                bottom: 0,
                            }}
                        >
                            <defs>
                                <linearGradient
                                    id="mrrGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#5288F5"
                                        stopOpacity={0.22}
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor="#5288F5"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                vertical={false}
                                stroke="var(--mui-palette-divider)"
                                strokeDasharray="4 5"
                            />

                            <XAxis
                                dataKey="month"
                                axisLine={{
                                    stroke: "var(--mui-palette-divider)",
                                }}
                                tickLine={false}
                                tick={{
                                    fill: "var(--mui-palette-text-secondary)",
                                    fontSize: 12,
                                }}
                                dy={8}
                            />

                            <YAxis
                                domain={[265, 285]}
                                ticks={[265, 270, 275, 280, 285]}
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "var(--mui-palette-text-secondary)",
                                    fontSize: 12,
                                }}
                                tickFormatter={(value) => `$${value}k`}
                                width={48}
                            />

                            <Tooltip
                                content={<RevenueTooltip />}
                                cursor={{
                                    stroke: "var(--mui-palette-text-secondary)",
                                    strokeDasharray: "4 4",
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke="#5288F5"
                                strokeWidth={2.5}
                                fill="url(#mrrGradient)"
                                activeDot={{
                                    r: 5,
                                    fill: "#5288F5",
                                    stroke: "#FFFFFF",
                                    strokeWidth: 2,
                                }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </Box>
            </Box>

            <Box
                sx={{
                    mt: 3,
                    p: 1,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "22px",
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "repeat(2, minmax(0, 1fr))",
                        sm: "repeat(4, minmax(0, 1fr))",
                    },
                    gap: 1,

                    ".dark &": {
                        borderColor: "#29303D",
                    },
                }}
            >
                {plans.map((plan) => (
                    <Box
                        key={plan.name}
                        sx={{
                            minWidth: 0,
                            p: 1.2,
                            bgcolor: "action.hover",
                            borderRadius: "8px",

                            ".dark &": {
                                bgcolor: "#1A202D",
                            },
                        }}
                    >
                        <Stack
                            direction="row"
                            sx={{
                                alignItems: "center",
                                gap: 1,
                                mb: 0.7,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 3,
                                    height: 18,
                                    borderRadius: 2,
                                    bgcolor: plan.color,
                                    flexShrink: 0,
                                }}
                            />

                            <Typography
                                sx={{
                                    fontSize: { xs: 14, sm: 17 },
                                    fontWeight: 700,
                                    whiteSpace: "nowrap",
                                    color: "text.primary",
                                }}
                            >
                                {plan.revenue}
                            </Typography>
                        </Stack>

                        <Typography
                            sx={{
                                fontSize: 12,
                                color: "text.secondary",
                                whiteSpace: "nowrap",
                            }}
                        >
                            {plan.name} · {plan.subscribers}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    )
}