'use client'

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {ResponsiveContainer, ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip,} from "recharts";

const burndownData = [
    { day: "Days 1", remaining: 124, ideal: 120 },
    { day: "Days 2", remaining: 118, ideal: 106.67 },
    { day: "Days 3", remaining: 108, ideal: 93.33 },
    { day: "Days 4", remaining: 100, ideal: 80 },
    { day: "Days 5", remaining: 92, ideal: 66.67 },
    { day: "Days 6", remaining: 80, ideal: 53.33 },
    { day: "Days 7", remaining: 76, ideal: 40 },
    { day: "Days 8", remaining: 60, ideal: 26.67 },
    { day: "Days 9", remaining: 40, ideal: 13.33 },
    { day: "Days 10", remaining: null, ideal: 0 },
];

const workloadData = [
    {
        name: "Kenji Watanabe",
        status: "Over capacity",
        points: "21 / 20",
        percentage: "105%",
        filled: 10,
        color: "#F59E0B",
    },
    {
        name: "Grace Liu",
        status: "On track",
        points: "16 / 18",
        percentage: "89%",
        filled: 9,
        color: "#3B82F6",
    },
    {
        name: "Rafael Duarte",
        status: "On track",
        points: "14 / 20",
        percentage: "70%",
        filled: 7,
        color: "#60A5FA",
    },
    {
        name: "Chloé Martin",
        status: "Has capacity",
        points: "9 / 16",
        percentage: "56%",
        filled: 6,
        color: "#2DD4BF",
    },
    {
        name: "Noah Fischer",
        status: "Onboarding",
        points: "6 / 12",
        percentage: "50%",
        filled: 5,
        color: "#2DD4BF",
    },
];

const cardSx = {
    minWidth: 0,
    minHeight: 470,
    height: "100%",
    p: { xs: 2, md: 3 },
    bgcolor: "background.paper",
    border: "1px solid",
    borderColor: "divider",
    borderRadius: "24px",
    display: "flex",
    flexDirection: "column",
    ".dark &": {
        bgcolor: "#171A22",
        borderColor: "#292D38",
    },
};

function LegendItem({ color, label, outlined = false }) {
    return (
        <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center" }}
        >
            <Box
                sx={{
                    width: 10,
                    height: 10,
                    borderRadius: outlined ? "2px" : "50%",
                    border: outlined ? `1.5px solid ${color}` : "none",
                    bgcolor: outlined ? "transparent" : color,
                    flexShrink: 0,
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
    );
}

function SprintBurndown() {
    return (
        <Box sx={cardSx}>
            <Stack spacing={0.6}>
                <Typography
                    sx={{
                        fontSize: 18,
                        fontWeight: 600,
                        color: "text.primary",
                    }}
                >
                    Sprint burndown
                </Typography>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: "text.secondary",
                    }}
                >
                    Remaining story points against the ideal line
                </Typography>
            </Stack>

            <Box
                sx={{
                    width: "100%",
                    height: { xs: 320, md: 365 },
                    mt: 2.5,
                }}
            >
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                        data={burndownData}
                        margin={{
                            top: 8,
                            right: 18,
                            left: 0,
                            bottom: 5,
                        }}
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
                            padding={{
                                left: 5,
                                right: 18,
                            }}
                            tick={{
                                fill: "var(--mui-palette-text-secondary)",
                                fontSize: 11,
                            }}
                            interval={0}
                            dy={10}
                        />

                        <YAxis
                            domain={[0, 140]}
                            ticks={[
                                0, 20, 40, 60,
                                80, 100, 120, 140,
                            ]}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "var(--mui-palette-text-secondary)",
                                fontSize: 11,
                            }}
                            width={42}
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
                                color: "var(--mui-palette-text-secondary)",
                                marginBottom: 6,
                            }}
                            formatter={(value, name) => [
                                value ?? "—",
                                name === "remaining"
                                    ? "Remaining"
                                    : "Ideal",
                            ]}
                        />

                        <Area
                            type="monotone"
                            dataKey="remaining"
                            stroke="none"
                            fill="#3B82F6"
                            fillOpacity={0.13}
                            connectNulls={false}
                            isAnimationActive={false}
                        />

                        <Line
                            type="linear"
                            dataKey="ideal"
                            stroke="#8491A7"
                            strokeWidth={2}
                            strokeDasharray="6 5"
                            dot={false}
                            activeDot={false}
                            isAnimationActive={false}
                        />

                        <Line
                            type="monotone"
                            dataKey="remaining"
                            stroke="#3B82F6"
                            strokeWidth={2.5}
                            connectNulls={false}
                            dot={{
                                r: 3.5,
                                fill: "#3B82F6",
                                stroke: "var(--mui-palette-background-paper)",
                                strokeWidth: 1.5,
                            }}
                            activeDot={{
                                r: 6,
                                stroke: "var(--mui-palette-background-paper)",
                                strokeWidth: 2,
                            }}
                            isAnimationActive={false}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </Box>

            <Stack
                direction="row"
                spacing={3}
                sx={{
                    alignItems: "center",
                    mt: "auto",
                    pt: 2,
                }}
            >
                <LegendItem
                    color="#8491A7"
                    label="Ideal"
                    outlined
                />

                <LegendItem
                    color="#3B82F6"
                    label="Remaining"
                />
            </Stack>
        </Box>
    );
}

function WorkloadRow({ member }) {
    return (
        <Stack
            spacing={1.2}
            sx={{
                width: "100%",
                minWidth: 0,
            }}
        >
            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    minWidth: 0,
                }}
            >
                <Typography
                    sx={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "text.primary",
                        minWidth: 0,
                    }}
                >
                    {member.name}
                </Typography>

                <Typography
                    sx={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "text.primary",
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                    }}
                >
                    {member.points}
                </Typography>
            </Stack>

            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                }}
            >
                <Typography
                    sx={{
                        fontSize: 12,
                        color: "text.secondary",
                    }}
                >
                    {member.status}
                </Typography>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: "text.secondary",
                        whiteSpace: "nowrap",
                    }}
                >
                    {member.percentage}
                </Typography>
            </Stack>

            <Stack
                direction="row"
                spacing={0.7}
                sx={{
                    width: "100%",
                    alignItems: "center",
                }}
            >
                {Array.from({ length: 10 }).map((_, index) => (
                    <Box
                        key={index}
                        sx={{
                            flex: 1,
                            minWidth: 0,
                            height: 15,
                            borderRadius: "5px",
                            bgcolor:
                                index < member.filled
                                    ? member.color
                                    : "action.hover",
                            transition: "background-color 0.2s ease",
                            ".dark &": {
                                bgcolor:
                                    index < member.filled
                                        ? member.color
                                        : "rgba(255,255,255,0.09)",
                            },
                        }}
                    />
                ))}
            </Stack>
        </Stack>
    );
}

function TeamWorkload() {
    return (
        <Box sx={cardSx}>
            <Stack spacing={0.6}>
                <Typography
                    sx={{
                        fontSize: 18,
                        fontWeight: 600,
                        color: "text.primary",
                    }}
                >
                    Team workload
                </Typography>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: "text.secondary",
                    }}
                >
                    Assigned points vs capacity
                </Typography>
            </Stack>

            <Stack
                spacing={3}
                sx={{
                    mt: 3.75,
                    width: "100%",
                }}
            >
                {workloadData.map((member) => (
                    <WorkloadRow
                        key={member.name}
                        member={member}
                    />
                ))}
            </Stack>
        </Box>
    )
}

export default function ProjectOpsOverview() {
    return (
        <Box
            sx={{
                mt: 2.5,
                mb: 3,
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    lg: "minmax(0, 6fr) minmax(0, 4fr)",
                },
                gap: 3,
                alignItems: "stretch",
            }}
        >
            <SprintBurndown />
            <TeamWorkload />
        </Box>
    )
}
