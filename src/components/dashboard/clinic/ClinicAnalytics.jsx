'use client'

import { Box, Typography, Stack } from "@mui/material";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, } from "recharts";

const visitsData = [
    { day: "Mon", inPerson: 152, telehealth: 38 },
    { day: "Tue", inPerson: 180, telehealth: 20 },
    { day: "Wed", inPerson: 147, telehealth: 63 },
    { day: "Thu", inPerson: 153, telehealth: 65 },
    { day: "Fri", inPerson: 117, telehealth: 78 },
    { day: "Sat", inPerson: 71, telehealth: 4 },
    { day: "Sun", inPerson: 0, telehealth: 12 },
];

const departmentData = [
    { name: "General practice", value: 34, color: "#3B82F6" },
    { name: "Paediatrics", value: 21, color: "#F59E0B" },
    { name: "Dermatology", value: 16, color: "#22C55E" },
    { name: "Cardiology", value: 15, color: "#EC4899" },
    { name: "Physiotherapy", value: 14, color: "#9CA3AF" },
];

const cardStyle = {
    minWidth: 0,
    height: "100%",
    p: 3,
    borderRadius: 4,
    bgcolor: "background.paper",
    border: "1px solid",
    borderColor: "divider",
    ".dark &": {
        bgcolor: "#171A22",
        borderColor: "#292D38",
    },
};

const titleStyle = {
    fontSize: 21,
    fontWeight: 700,
    color: "text.primary",
};

const subtitleStyle = {
    mt: 0.6,
    fontSize: 14,
    color: "text.secondary",
};

const chartTickStyle = {
    fill: "var(--mui-palette-text-secondary)",
    fontSize: 12,
};

const tooltipStyle = {
    backgroundColor: "var(--mui-palette-background-paper)",
    border: "1px solid var(--mui-palette-divider)",
    borderRadius: 10,
    color: "var(--mui-palette-text-primary)",
    fontSize: 12,
};

function PatientVisits() {
    return (
        <Box sx={cardStyle}>
            <Typography sx={titleStyle}>
                Patient visits this week
            </Typography>

            <Typography sx={subtitleStyle}>
                In person and telehealth
            </Typography>

            <Typography
                sx={{
                    mt: 1.5,
                    fontSize: 12,
                    color: "text.secondary",
                }}
            >
                Stacked bar chart of patient visits by day. Thursday was busiest with 218 visits.
            </Typography>

            <Box sx={{ width: "100%", height: 280, mt: 2 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={visitsData}
                        margin={{
                            top: 5,
                            right: 10,
                            left: -12,
                            bottom: 0,
                        }}
                        barCategoryGap="25%"
                    >
                        <CartesianGrid
                            vertical={false}
                            stroke="var(--mui-palette-divider)"
                            strokeDasharray="4 4"
                        />

                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={chartTickStyle}
                            dy={10}
                        />

                        <YAxis
                            domain={[0, 250]}
                            ticks={[0, 50, 100, 150, 200, 250]}
                            axisLine={false}
                            tickLine={false}
                            tick={chartTickStyle}
                        />

                        <Tooltip
                            contentStyle={tooltipStyle}
                            itemStyle={{
                                color: "var(--mui-palette-text-primary)",
                            }}
                            labelStyle={{
                                color: "var(--mui-palette-text-primary)",
                                marginBottom: 5,
                            }}
                        />

                        <Bar
                            dataKey="inPerson"
                            name="In person"
                            stackId="visits"
                            fill="#3B82F6"
                            barSize={35}
                        />

                        <Bar
                            dataKey="telehealth"
                            name="Telehealth"
                            stackId="visits"
                            fill="#F59E0B"
                            barSize={35}
                            radius={[5, 5, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </Box>

            <Stack
                direction="row"
                spacing={3}
                sx={{
                    mt: 1.5,
                    justifyContent: "center",
                    flexWrap: "wrap",
                    rowGap: 1,
                }}
            >
                <LegendItem color="#3B82F6" label="In person" />
                <LegendItem color="#F59E0B" label="Telehealth" />
            </Stack>
        </Box>
    );
}

function DepartmentVisits() {
    return (
        <Box sx={cardStyle}>
            <Typography sx={titleStyle}>
                Visits by department
            </Typography>

            <Typography sx={subtitleStyle}>
                Share of this month’s appointments
            </Typography>

            <Stack
                direction={{ xs: "column", sm: "row", lg: "column", xl: "row" }}
                spacing={2}
                sx={{
                    mt: 3,
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Box
                    sx={{
                        width: { xs: 190, sm: 160, lg: 190, xl: "55%" },
                        maxWidth: "100%",
                        height: 210,
                        flexShrink: 0,
                    }}
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={departmentData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={85}
                                paddingAngle={2}
                                stroke="none"
                            >
                                {departmentData.map((item) => (
                                    <Cell
                                        key={item.name}
                                        fill={item.color}
                                    />
                                ))}
                            </Pie>

                            <Tooltip
                                contentStyle={tooltipStyle}
                                formatter={(value) => [`${value}%`, "Share"]}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </Box>

                <Stack
                    spacing={2}
                    sx={{
                        width: "100%",
                        minWidth: 0,
                    }}
                >
                    {departmentData.map((item) => (
                        <Stack
                            key={item.name}
                            direction="row"
                            spacing={1}
                            sx={{
                                alignItems: "center",
                                minWidth: 0,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 9,
                                    height: 9,
                                    borderRadius: "50%",
                                    bgcolor: item.color,
                                    flexShrink: 0,
                                }}
                            />

                            <Typography
                                sx={{
                                    fontSize: 12,
                                    color: "text.secondary",
                                    flex: 1,
                                    minWidth: 0,
                                    lineHeight: 1.4,
                                }}
                            >
                                {item.name}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 12,
                                    fontWeight: 600,
                                    color: "text.primary",
                                }}
                            >
                                {item.value}%
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Stack>
        </Box>
    );
}

function LegendItem({ color, label }) {
    return (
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
                }}
            >
                {label}
            </Typography>
        </Stack>
    )
}

export default function ClinicAnalytics() {
    return (
        <Box
            sx={{
                mt: "10px",
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    lg: "minmax(0, 7fr) minmax(0, 3fr)",
                },
                gap: 2.5,
                alignItems: "stretch",
            }}
        >
            <PatientVisits />
            <DepartmentVisits />
        </Box>
    )
}
