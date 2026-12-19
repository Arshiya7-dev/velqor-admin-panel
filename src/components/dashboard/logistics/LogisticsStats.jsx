import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const stats = [
    {
        title: "In transit",
        value: "1,284",
        color: "#244A9F",
        dot: "#DCE8FF",
        bars: [35, 48, 62, 70, 82, 100],
        barColor: "#91B5FF",
        trend: "↗ 8.4%",
        trendColor: "#DCE8FF",
        comparison: "vs last week",
    },
    {
        title: "On-time delivery",
        value: "96.2%",
        color: "#111F20",
        dot: "#39B98D",
        bars: [42, 55, 62, 72, 88, 100],
        barColor: "#24715F",
        trend: "↗ 0.8 pts",
        trendColor: "#79D5B3",
        comparison: "vs October",
    },
    {
        title: "Delayed",
        value: "37",
        color: "#211F19",
        dot: "#E7A52E",
        bars: [45, 70, 65, 78, 72, 100],
        barColor: "#84672D",
        trend: "↗ 5",
        trendColor: "#F1A0A0",
        comparison: "since 8:00 AM",
    },
    {
        title: "Active fleet",
        value: "64 / 72",
        color: "#15212D",
        dot: "#45A7E9",
        bars: [45, 60, 85, 70, 100, 82],
        barColor: "#28658C",
        trend: "8",
        trendColor: "#B7C2D3",
        comparison: "in maintenance",
    },
    {
        title: "Avg. delivery time",
        value: "2.4 days",
        color: "#211F19",
        dot: "#E7A52E",
        bars: [100, 82, 72, 60, 65, 35],
        barColor: "#84672D",
        trend: "↘ 0.3 days",
        trendColor: "#79D5B3",
        comparison: "vs October",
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
                border: "1px solid",
                borderColor: highlighted ? "transparent" : "divider",
                display: "flex",
                flexDirection: "column",

                "& .stat-title": {
                    color: highlighted ? "#F1F5F9" : "text.secondary",
                },

                "& .stat-comparison": {
                    color: highlighted
                        ? "rgba(226,232,240,0.75)"
                        : "text.secondary",
                },

                "& .stat-trend-bg": {
                    bgcolor: highlighted
                        ? "rgba(255,255,255,0.08)"
                        : "action.hover",
                },

                "& .stat-divider": {
                    borderColor: highlighted
                        ? "rgba(255,255,255,0.13)"
                        : "divider",
                },

                ".dark &": highlighted
                    ? {}
                    : {
                          bgcolor: stat.color,
                          color: "#F8FAFC",
                          borderColor: "rgba(255,255,255,0.06)",

                          "& .stat-title": {
                              color: "#F1F5F9",
                          },

                          "& .stat-comparison": {
                              color: "rgba(226,232,240,0.75)",
                          },

                          "& .stat-trend-bg": {
                              bgcolor: "rgba(255,255,255,0.08)",
                          },

                          "& .stat-divider": {
                              borderColor: "rgba(255,255,255,0.13)",
                          },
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
                    className="stat-title"
                    sx={{
                        fontSize: 15,
                        fontWeight: 500,
                        whiteSpace: "nowrap",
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
                className="stat-divider"
                sx={{
                    mt: 1.5,
                    pt: 2,
                    borderTop: "1px dashed",
                }}
            >
                <Box
                    className="stat-trend-bg"
                    sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        px: 1.25,
                        py: 0.5,
                        borderRadius: 5,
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
                    className="stat-comparison"
                    sx={{
                        mt: 1.5,
                        fontSize: 13,
                    }}
                >
                    {stat.comparison}
                </Typography>
            </Box>
        </Box>
    );
}

export default function LogisticsStats() {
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
