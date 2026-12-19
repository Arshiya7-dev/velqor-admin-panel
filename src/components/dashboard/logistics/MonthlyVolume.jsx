'use client'

import { Box, Stack, Typography, } from "@mui/material";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, } from "recharts";

const monthlyData = [
    { month: "Jun", delivered: 18420, returned: 0 },
    { month: "Jul", delivered: 20000, returned: 0 },
    { month: "Aug", delivered: 21100, returned: 0 },
    { month: "Sep", delivered: 22200, returned: 0 },
    { month: "Oct", delivered: 23500, returned: 0 },
    { month: "Nov", delivered: 23870, returned: 0 },
];

const LegendItem = ({ color, label }) => (
    <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center" }}
    >
        <Box
            sx={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                bgcolor: color,
            }}
        />

        <Typography
            sx={{
                fontSize: 12,
                color: "text.secondary",
                fontWeight: 500,
            }}
        >
            {label}
        </Typography>
    </Stack>
);

export default function MonthlyVolume() {
    return (
        <Box
            sx={{
                width: "100%",
                minWidth: 0,
                mt: 3.75,
                mb: 3,
                p: { xs: 2, md: 3 },
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "24px",

                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "#292D38",
                },
            }}
        >
            <Stack spacing={0.6}>
                <Typography
                    sx={{
                        fontSize: 18,
                        fontWeight: 600,
                        color: "text.primary",
                    }}
                >
                    Monthly volume
                </Typography>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: "text.secondary",
                    }}
                >
                    Delivered and returned parcels, June to November
                </Typography>
            </Stack>

            <Box
                sx={{
                    width: "100%",
                    height: { xs: 270, md: 330 },
                    mt: 2.5,
                }}
            >
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={monthlyData}
                        margin={{
                            top: 10,
                            right: 12,
                            left: 8,
                            bottom: 0,
                        }}
                    >
                        <CartesianGrid
                            vertical={false}
                            stroke="var(--mui-palette-divider)"
                            strokeDasharray="4 5"
                        />

                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "var(--mui-palette-text-secondary)",
                                fontSize: 12,
                            }}
                            dy={10}
                        />

                        <YAxis
                            domain={[0, 25000]}
                            ticks={[
                                0,
                                5000,
                                10000,
                                15000,
                                20000,
                                25000,
                            ]}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "var(--mui-palette-text-secondary)",
                                fontSize: 11,
                            }}
                            tickFormatter={(value) =>
                                value === 0
                                    ? "0"
                                    : `${value / 1000}k`
                            }
                            width={45}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "var(--mui-palette-background-paper)",
                                border: "1px solid var(--mui-palette-divider)",
                                borderRadius: 10,
                                color: "var(--mui-palette-text-primary)",
                                fontSize: 12,
                            }}
                            labelStyle={{
                                color: "var(--mui-palette-text-primary)",
                                marginBottom: 6,
                            }}
                            itemStyle={{
                                color: "var(--mui-palette-text-secondary)",
                            }}
                            formatter={(value, name) => [
                                Number(value).toLocaleString("en-US"),
                                name === "delivered"
                                    ? "Delivered"
                                    : "Returned",
                            ]}
                        />

                        <Line
                            type="monotone"
                            dataKey="delivered"
                            stroke="#3B82F6"
                            strokeWidth={2.5}
                            dot={{
                                r: 4,
                                fill: "#3B82F6",
                                stroke: "var(--mui-palette-background-paper)",
                                strokeWidth: 2,
                            }}
                            activeDot={{
                                r: 6,
                                stroke: "var(--mui-palette-background-paper)",
                                strokeWidth: 2,
                            }}
                        />

                        <Line
                            type="monotone"
                            dataKey="returned"
                            stroke="#F97316"
                            strokeWidth={2.5}
                            dot={{
                                r: 4,
                                fill: "#F97316",
                                stroke: "var(--mui-palette-background-paper)",
                                strokeWidth: 2,
                            }}
                            activeDot={{
                                r: 6,
                                stroke: "var(--mui-palette-background-paper)",
                                strokeWidth: 2,
                            }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </Box>

            <Stack
                direction="row"
                spacing={3}
                sx={{
                    alignItems: "center",
                    mt: 1.5,
                    justifyContent: "center",
                }}
            >
                <LegendItem
                    color="#3B82F6"
                    label="Delivered"
                />

                <LegendItem
                    color="#F97316"
                    label="Returned"
                />
            </Stack>
        </Box>
    )
}
