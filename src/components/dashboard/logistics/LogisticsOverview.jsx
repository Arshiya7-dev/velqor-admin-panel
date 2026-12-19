'use client'

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, } from "recharts";
import FleetMap from "./FleetMap";

const deliveryData = [
    { hub: "North", onTime: 365, delayed: 43, exception: 22 },
    { hub: "East", onTime: 324, delayed: 25, exception: 11 },
    { hub: "South", onTime: 248, delayed: 47, exception: 15 },
    { hub: "West", onTime: 323, delayed: 14, exception: 3 },
];

const legendItems = [
    { label: "On time", color: "#3B82F6" },
    { label: "Delayed", color: "#EAB308" },
    { label: "Exception", color: "#F97316" },
];

function CardHeader({ title, subtitle }) {
    return (
        <Stack spacing={0.75}>
            <Typography
                sx={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "text.primary",
                }}
            >
                {title}
            </Typography>

            <Typography
                sx={{
                    fontSize: 13,
                    color: "text.secondary",
                }}
            >
                {subtitle}
            </Typography>
        </Stack>
    );
}

function DeliveryStatusChart() {
    return (
        <Box sx={{ width: "100%", height: 330, mt: 3 }}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={deliveryData}
                    margin={{
                        top: 8,
                        right: 4,
                        left: -18,
                        bottom: 4,
                    }}
                    barSize={30}
                >
                    <CartesianGrid
                        stroke="var(--mui-palette-divider)"
                        strokeDasharray="4 4"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="hub"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                            fill: "var(--mui-palette-text-secondary)",
                            fontSize: 11,
                        }}
                        dy={10}
                    />

                    <YAxis
                        domain={[0, 450]}
                        ticks={[
                            0, 50, 100, 150, 200,
                            250, 300, 350, 400, 450,
                        ]}
                        axisLine={false}
                        tickLine={false}
                        tick={{
                            fill: "var(--mui-palette-text-secondary)",
                            fontSize: 10,
                        }}
                    />

                    <Tooltip
                        cursor={{
                            fill: "var(--mui-palette-action-hover)",
                        }}
                        contentStyle={{
                            backgroundColor: "var(--mui-palette-background-paper)",
                            border: "1px solid var(--mui-palette-divider)",
                            borderRadius: 10,
                            color: "var(--mui-palette-text-primary)",
                            fontSize: 12,
                        }}
                        labelStyle={{
                            color: "var(--mui-palette-text-primary)",
                        }}
                        itemStyle={{
                            color: "var(--mui-palette-text-secondary)",
                        }}
                    />

                    <Bar
                        dataKey="onTime"
                        name="On time"
                        stackId="delivery"
                        fill="#3B82F6"
                    />

                    <Bar
                        dataKey="delayed"
                        name="Delayed"
                        stackId="delivery"
                        fill="#EAB308"
                    />

                    <Bar
                        dataKey="exception"
                        name="Exception"
                        stackId="delivery"
                        fill="#F97316"
                        radius={[5, 5, 0, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>
        </Box>
    );
}

function DeliveryLegend() {
    return (
        <Stack
            direction="row"
            sx={{
                flexWrap: "wrap",
                columnGap: 2.5,
                rowGap: 1.5,
                mt: 3,
            }}
        >
            {legendItems.map((item) => (
                <Stack
                    key={item.label}
                    direction="row"
                    spacing={0.75}
                    sx={{ alignItems: "center" }}
                >
                    <Box
                        sx={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            bgcolor: item.color,
                        }}
                    />

                    <Typography
                        sx={{
                            fontSize: 13,
                            color: "text.secondary",
                            fontWeight: 500,
                        }}
                    >
                        {item.label}
                    </Typography>
                </Stack>
            ))}
        </Stack>
    );
}

export default function LogisticsOverview() {
    const cardSx = {
        minWidth: 0,
        p: 3,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",

        ".dark &": {
            bgcolor: "#171A22",
            borderColor: "#292D38",
        },
    };

    return (
        <Box
            sx={{
                mt: 2.5,
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    lg: "minmax(0, 7fr) minmax(280px, 3fr)",
                },
                gap: 2.5,
                alignItems: "stretch",
            }}
        >
            <Box sx={cardSx}>
                <CardHeader
                    title="Fleet map"
                    subtitle="Vehicle positions updated every 2 minutes"
                />

                <Box sx={{ mt: 2.5 }}>
                    <FleetMap />
                </Box>
            </Box>

            <Box sx={cardSx}>
                <CardHeader
                    title="Delivery status by hub"
                    subtitle="Today's completed and open deliveries"
                />

                <DeliveryStatusChart />

                <DeliveryLegend />
            </Box>
        </Box>
    )
}
