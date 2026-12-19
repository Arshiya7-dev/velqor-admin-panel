'use client'

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, } from "recharts";

const teamData = [
    { team: "Engineering", employees: 88 },
    { team: "Sales", employees: 42 },
    { team: "Customer success", employees: 36 },
    { team: "Operations", employees: 30 },
    { team: "Marketing", employees: 20 },
    { team: "Finance", employees: 16 },
    { team: "People", employees: 12 },
];

const attendanceData = [
    { day: "Mon", present: 94.2, remote: 38 },
    { day: "Tue", present: 95.1, remote: 42 },
    { day: "Wed", present: 93.1, remote: 46 },
    { day: "Thu", present: 96.2, remote: 40 },
    { day: "Fri", present: 94.8, remote: 52.6 },
];

function CardControls() {
    return (
        <Stack
            direction="row"
            spacing={1}
            sx={{ color: "text.disabled" }}
        >
            <DragIndicatorIcon sx={{ fontSize: 20 }} />
            <SwapHorizIcon sx={{ fontSize: 20 }} />
        </Stack>
    );
}

function CardHeader({ title, subtitle }) {
    return (
        <Stack
            direction="row"
            sx={{
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 2,
            }}
        >
            <Box sx={{ minWidth: 0 }}>
                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 17,
                        fontWeight: 600,
                        lineHeight: 1.5,
                    }}
                >
                    {title}
                </Typography>

                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 12,
                        mt: 0.5,
                    }}
                >
                    {subtitle}
                </Typography>
            </Box>

            <CardControls />
        </Stack>
    );
}

const tooltipStyle = {
    backgroundColor: "var(--mui-palette-background-paper)",
    border: "1px solid var(--mui-palette-divider)",
    borderRadius: 10,
    color: "var(--mui-palette-text-primary)",
    fontSize: 12,
};

const axisTickStyle = {
    fill: "var(--mui-palette-text-secondary)",
    fontSize: 11,
};

function HeadcountCard() {
    return (
        <Box
            sx={{
                minWidth: 0,
                minHeight: 390,
                height: "100%",
                p: 3,
                borderRadius: "24px",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.045)",
                },
            }}
        >
            <CardHeader
                title="Headcount by team"
                subtitle="Full-time employees"
            />

            <Box sx={{ width: "100%", height: 285, mt: 3.75 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={teamData}
                        layout="vertical"
                        margin={{ top: 0, right: 8, bottom: 0, left: 0 }}
                        barCategoryGap="32%"
                    >
                        <CartesianGrid
                            horizontal={false}
                            vertical
                            stroke="var(--mui-palette-divider)"
                            strokeDasharray="3 4"
                        />

                        <XAxis
                            type="number"
                            domain={[0, 90]}
                            ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90]}
                            axisLine={false}
                            tickLine={false}
                            tick={axisTickStyle}
                            tickMargin={10}
                        />

                        <YAxis
                            type="category"
                            dataKey="team"
                            width={116}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                ...axisTickStyle,
                                fontSize: 10.5,
                            }}
                        />

                        <Tooltip
                            cursor={{
                                fill: "var(--mui-palette-action-hover)",
                            }}
                            contentStyle={tooltipStyle}
                            formatter={(value) => [`${value}`, "Employees"]}
                        />

                        <Bar
                            dataKey="employees"
                            fill="#4169E1"
                            barSize={13}
                            radius={[0, 5, 5, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    )
}

function AttendanceCard() {
    return (
        <Box
            sx={{
                minWidth: 0,
                minHeight: 390,
                height: "100%",
                p: 3,
                borderRadius: "24px",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.045)",
                },
            }}
        >
            <CardHeader
                title="Attendance this week"
                subtitle="Share of scheduled employees, in office and remote"
            />

            <Typography
                sx={{
                    color: "text.secondary",
                    fontSize: 11,
                    lineHeight: 1.7,
                    mt: 1.5,
                }}
            >
                Line chart of attendance this week. Present between 93.1% and
                96.2%, remote rising to 52.6% on Friday.
            </Typography>

            <Box sx={{ width: "100%", height: 250, mt: 1.5 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={attendanceData}
                        margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
                    >
                        <CartesianGrid
                            horizontal
                            vertical={false}
                            stroke="var(--mui-palette-divider)"
                            strokeDasharray="3 4"
                        />

                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={axisTickStyle}
                            tickMargin={12}
                        />

                        <YAxis
                            type="number"
                            domain={[30, 100]}
                            ticks={[30, 40, 50, 60, 70, 80, 90, 100]}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                ...axisTickStyle,
                                fontSize: 10,
                            }}
                            tickFormatter={(value) => `${value}%`}
                            width={42}
                        />

                        <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(value, name) => [
                                `${value}%`,
                                name === "present" ? "Present" : "Remote",
                            ]}
                        />

                        <Line
                            type="monotone"
                            dataKey="present"
                            stroke="#4169E1"
                            strokeWidth={2.5}
                            dot={{
                                r: 4,
                                fill: "#4169E1",
                                stroke: "#4169E1",
                                strokeWidth: 1,
                            }}
                            activeDot={{ r: 5 }}
                        />

                        <Line
                            type="monotone"
                            dataKey="remote"
                            stroke="#36C6AE"
                            strokeWidth={2.5}
                            dot={{
                                r: 4,
                                fill: "#36C6AE",
                                stroke: "#36C6AE",
                                strokeWidth: 1,
                            }}
                            activeDot={{ r: 5 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </Box>

            <Stack
                direction="row"
                spacing={2.5}
                sx={{
                    alignItems: "center",
                    justifyContent: "center",
                    mt: "auto",
                    pt: 1,
                }}
            >
                <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                >
                    <Box
                        sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: "#4169E1",
                        }}
                    />
                    <Typography sx={{ color: "text.secondary", fontSize: 11 }}>
                        Present
                    </Typography>
                </Stack>

                <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                >
                    <Box
                        sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: "#36C6AE",
                        }}
                    />
                    <Typography sx={{ color: "text.secondary", fontSize: 11 }}>
                        Remote
                    </Typography>
                </Stack>
            </Stack>
        </Box>
    );
}

export default function WorkforceAnalytics() {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "minmax(0, 1fr)",
                    lg: "repeat(2, minmax(0, 1fr))",
                },
                gap: 3,
                mt: 3,
                mb: 3,
                alignItems: "stretch",
            }}
        >
            <HeadcountCard />
            <AttendanceCard />
        </Box>
    )
}
