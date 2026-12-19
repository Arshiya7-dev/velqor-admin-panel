import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const stats = [
    {
        title: "Sprint progress",
        value: "68%",
        color: "#244A9F",
        dot: "#DCE8FF",
        bars: [35, 40, 45, 55, 65, 75, 88, 100],
        barColor: "#91B5FF",
        trend: "↗ 4 pts",
        trendColor: "#DCE8FF",
        comparison: "ahead of plan",
    },
    {
        title: "Story points done",
        value: "84 / 124",
        color: "#111F20",
        dot: "#39B98D",
        bars: [38, 42, 48, 55, 65, 78, 88, 100],
        barColor: "#24715F",
        trend: "40",
        trendColor: "#B7C2D3",
        comparison: "remaining",
    },
    {
        title: "Open bugs",
        value: "23",
        color: "#211F19",
        dot: "#E7A52E",
        bars: [100, 88, 82, 72, 58, 48, 38, 32],
        barColor: "#84672D",
        trend: "↘ 6",
        trendColor: "#79D5B3",
        comparison: "this sprint",
    },
    {
        title: "Velocity",
        value: "41",
        color: "#15212D",
        dot: "#45A7E9",
        bars: [45, 58, 55, 70, 72, 100],
        barColor: "#28658C",
        trend: "↗ 3",
        trendColor: "#79D5B3",
        comparison: "3-sprint average",
    },
    {
        title: "Cycle time",
        value: "3.2 days",
        color: "#211F19",
        dot: "#E7A52E",
        bars: [100, 90, 78, 65, 62, 38],
        barColor: "#84672D",
        trend: "↘ 0.5 days",
        trendColor: "#79D5B3",
        comparison: "vs Sprint 41",
    },
];

function MiniBarChart({ bars, color }) {
    return (
        <Stack
            direction="row"
            spacing={1.5}
            sx={{
                height: 55,
                alignItems: "flex-end",
                justifyContent: "center",
                px: 1,
            }}
        >
            {bars.map((height, index) => (
                <Box
                    key={index}
                    sx={{
                        width: 9,
                        height: `${height * 0.52}px`,
                        borderRadius: 5,
                        bgcolor: color,
                    }}
                />
            ))}
        </Stack>
    );
}

function StatCard({ stat, highlighted = false }) {
    return (
        <Box
            sx={{
                minWidth: 0,
                minHeight: 270,
                p: 2.5,
                pt: 3.5,
                borderRadius: 4,
                bgcolor: highlighted ? stat.color : "background.paper",
                color: highlighted ? "#F8FAFC" : "text.primary",
                border: highlighted ? "none" : "1px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",
                ".dark &": {
                    bgcolor: stat.color,
                    color: "#F8FAFC",
                    borderColor: "transparent",
                },
            }}
        >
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
                        bgcolor: stat.dot,
                        flexShrink: 0,
                        boxShadow: highlighted
                            ? "0 0 0 4px rgba(255,255,255,0.12)"
                            : "none",
                    }}
                />

                <Typography
                    sx={{
                        fontSize: 15,
                        fontWeight: 500,
                        color: highlighted ? "#F1F5F9" : "text.primary",
                        whiteSpace: "nowrap",
                        ".dark &": {
                            color: "#F1F5F9",
                        },
                    }}
                >
                    {stat.title}
                </Typography>
            </Stack>

            <Typography
                sx={{
                    mt: 2.5,
                    fontSize: 32,
                    lineHeight: 1.2,
                    fontWeight: 700,
                    letterSpacing: "-0.5px",
                }}
            >
                {stat.value}
            </Typography>

            <Box sx={{ mt: 1.5 }}>
                <MiniBarChart
                    bars={stat.bars}
                    color={stat.barColor}
                />
            </Box>

            <Box
                sx={{
                    mt: 1.5,
                    pt: 2,
                    borderTop: "1px dashed",
                    borderColor: highlighted
                        ? "rgba(255,255,255,0.13)"
                        : "divider",
                    ".dark &": {
                        borderColor: "rgba(255,255,255,0.13)",
                    },
                }}
            >
                <Box
                    sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        px: 1.25,
                        py: 0.5,
                        borderRadius: 5,
                        bgcolor: highlighted
                            ? "rgba(255,255,255,0.08)"
                            : "action.hover",
                        ".dark &": {
                            bgcolor: "rgba(255,255,255,0.08)",
                        },
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: stat.trendColor,
                        }}
                    >
                        {stat.trend}
                    </Typography>
                </Box>

                <Typography
                    sx={{
                        mt: 1.5,
                        fontSize: 13,
                        color: highlighted
                            ? "rgba(226,232,240,0.75)"
                            : "text.secondary",
                        ".dark &": {
                            color: "rgba(226,232,240,0.75)",
                        },
                    }}
                >
                    {stat.comparison}
                </Typography>
            </Box>
        </Box>
    );
}

export default function ProjectOpsStats() {
    return (
        <Box
            sx={{
                mt: 5,
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                    lg: "repeat(3, minmax(0, 1fr))",
                    xl: "repeat(5, minmax(0, 1fr))",
                },
                gap: 3,
            }}
        >
            {stats.map((stat, index) => (
                <StatCard
                    key={stat.title}
                    stat={stat}
                    highlighted={index === 0}
                />
            ))}
        </Box>
    )
}
