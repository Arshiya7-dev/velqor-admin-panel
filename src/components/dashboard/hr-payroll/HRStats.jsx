import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const stats = [
    {
        title: "Headcount",
        value: "248",
        accent: "#A5BFFF",
        background: "#244A9D",
        bars: [35, 42, 48, 55, 62, 70, 76, 83, 89, 94, 100],
        trend: "↗ 6",
        description: "joined this month",
        highlighted: true,
    },
    {
        title: "Attendance today",
        value: "94.3%",
        accent: "#35B58B",
        background: "linear-gradient(135deg, #102522 0%, #171A22 100%)",
        bars: [30, 78, 64, 95, 55],
        trend: "↘ 1.9 pts",
        description: "vs Thursday",
    },
    {
        title: "On leave today",
        value: "11",
        accent: "#D99A2B",
        background: "linear-gradient(135deg, #292316 0%, #171A22 100%)",
        bars: [55, 70, 38, 100, 82, 95],
        trend: "4 pending",
        description: "requests",
    },
    {
        title: "Open roles",
        value: "7",
        accent: "#329CD5",
        background: "linear-gradient(135deg, #142A3A 0%, #171A22 100%)",
        bars: [100, 95, 88, 82, 72, 65, 50],
        trend: "↘ 2",
        description: "filled this week",
    },
    {
        title: "November payroll",
        value: "$1.42M",
        accent: "#E6AD36",
        background: "linear-gradient(135deg, #302719 0%, #171A22 100%)",
        bars: [35, 42, 49, 56, 64, 72, 79, 85, 91, 96, 100],
        trend: "↗ 2.6%",
        description: "vs October",
    },
];

function HRStatCard({ stat }) {
    const {
        title,
        value,
        accent,
        background,
        bars,
        trend,
        description,
        highlighted,
    } = stat;

    return (
        <Box
            component="article"
            sx={{
                minWidth: 0,
                minHeight: 285,
                p: 3,
                borderRadius: "26px",
                bgcolor: highlighted ? background : "background.paper",
                background: highlighted ? background : undefined,
                color: highlighted ? "#FFFFFF" : "text.primary",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
                border: "1px solid",
                borderColor: highlighted
                    ? "rgba(255,255,255,0.025)"
                    : "divider",

                ...(!highlighted && {
                    ".dark &": {
                        background,
                        borderColor: "rgba(255,255,255,0.025)",
                    },
                }),
            }}
        >
            <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center" }}
            >
                <Box
                    sx={{
                        width: 10,
                        height: 10,
                        flexShrink: 0,
                        borderRadius: "50%",
                        bgcolor: accent,
                        boxShadow: `0 0 10px ${accent}55`,
                    }}
                />

                <Typography
                    sx={{
                        fontSize: 15,
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        color: highlighted ? "#FFFFFF" : "text.primary",
                    }}
                >
                    {title}
                </Typography>
            </Stack>

            <Typography
                sx={{
                    fontSize: 32,
                    fontWeight: 700,
                    letterSpacing: "-1px",
                    mt: 2,
                    color: highlighted ? "#FFFFFF" : "text.primary",
                }}
            >
                {value}
            </Typography>

            <Stack
                direction="row"
                sx={{
                    height: 54,
                    alignItems: "flex-end",
                    justifyContent: "center",
                    gap: "6px",
                    mt: 1,
                    mb: 2,
                }}
            >
                {bars.map((height, index) => (
                    <Box
                        key={index}
                        sx={{
                            width: 7,
                            maxWidth: "100%",
                            height: `${height}%`,
                            borderRadius: "5px",
                            bgcolor:
                                highlighted && index === bars.length - 1
                                    ? "#FFFFFF"
                                    : accent,
                            opacity:
                                highlighted && index === bars.length - 1
                                    ? 1
                                    : 0.45 + (index / bars.length) * 0.45,
                        }}
                    />
                ))}
            </Stack>

            <Box>
                <Box
                    sx={{
                        borderTop: "1px dashed",
                        borderColor: highlighted
                            ? "rgba(255,255,255,0.13)"
                            : "divider",
                        mb: 2,
                    }}
                />

                <Box
                    sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        px: 1.2,
                        py: 0.5,
                        mb: 1,
                        borderRadius: "30px",
                        bgcolor: highlighted
                            ? "rgba(255,255,255,0.12)"
                            : "action.hover",
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: highlighted
                                ? "#DCE8FF"
                                : "text.secondary",
                        }}
                    >
                        {trend}
                    </Typography>
                </Box>

                <Typography
                    sx={{
                        fontSize: 13,
                        color: highlighted
                            ? "rgba(220,228,240,0.78)"
                            : "text.secondary",
                    }}
                >
                    {description}
                </Typography>
            </Box>
        </Box>
    )
}

export default function HRStats() {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                    lg: "repeat(3, minmax(0, 1fr))",
                    xl: "repeat(5, minmax(0, 1fr))",
                },
                gap: 3,
                mt: 4,
            }}
        >
            {stats.map((stat) => (
                <HRStatCard key={stat.title} stat={stat} />
            ))}
        </Box>
    )
}
