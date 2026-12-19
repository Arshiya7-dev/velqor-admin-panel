import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const weekdays = [
    { day: "Mon", height: 310 },
    { day: "Tue", height: 350 },
    { day: "Wed", height: 450 },
    { day: "Thu", height: 400 },
    { day: "Fri", height: 290 },
    { day: "Sat", height: 100 },
    { day: "Sun", height: 150 },
];

export default function TrialSignups() {
    return (
        <Box
            sx={{
                minHeight: 500,
                height: "100%",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "24px",
                p: 3,
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",

                "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "65%",
                    height: "65%",
                    background:
                        "radial-gradient(ellipse at top right, rgba(56, 189, 248, 0.13) 0%, rgba(56, 189, 248, 0.04) 35%, transparent 75%)",
                    pointerEvents: "none",
                },

                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.06)",

                    "&::before": {
                        background:
                            "radial-gradient(ellipse at top right, rgba(56, 189, 248, 0.22) 0%, rgba(56, 189, 248, 0.08) 35%, transparent 75%)",
                    },
                },
            }}
        >
            <Typography
                sx={{
                    color: "primary.main",
                    fontSize: 17,
                    fontWeight: 600,
                    ".dark &": {
                        color: "#7DD3FC",
                    },
                }}
            >
                Trial signups by weekday
            </Typography>

            <Typography
                sx={{
                    color: "text.secondary",
                    fontSize: 12,
                    mt: 1,
                }}
            >
                This week · 412 trials · busiest on Wednesday
            </Typography>

            <Box
                sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    mt: 5,
                    pb: 1,
                }}
            >
                <Stack
                    direction="row"
                    sx={{
                        width: "100%",
                        height: 450,
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        gap: 2,
                    }}
                >
                    {weekdays.map((item, index) => (
                        <Box
                            key={item.day}
                            sx={{
                                flex: 1,
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "flex-end",
                                alignItems: "center",
                            }}
                        >
                            <Box
                                sx={{
                                    width: "100%",
                                    maxWidth: 34,
                                    height: item.height,
                                    bgcolor:
                                        index === 2
                                            ? "#38BDF8"
                                            : "action.selected",
                                    borderRadius: "12px",
                                    ".dark &": {
                                        bgcolor:
                                            index === 2
                                                ? "#38BDF8"
                                                : "#354568",
                                    },
                                }}
                            />
                        </Box>
                    ))}
                </Stack>

                <Stack
                    direction="row"
                    sx={{
                        width: "100%",
                        justifyContent: "space-between",
                        mt: 2,
                        gap: 2,
                    }}
                >
                    {weekdays.map((item) => (
                        <Typography
                            key={item.day}
                            sx={{
                                flex: 1,
                                textAlign: "center",
                                color: "text.secondary",
                                fontSize: 12,
                            }}
                        >
                            {item.day}
                        </Typography>
                    ))}
                </Stack>
            </Box>
        </Box>
    )
}
