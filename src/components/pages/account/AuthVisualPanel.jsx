import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import LinearProgress from "@mui/material/LinearProgress";
import KeyboardCommandKeyIcon from "@mui/icons-material/KeyboardCommandKey";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import AccessibilityNewOutlinedIcon from "@mui/icons-material/AccessibilityNewOutlined";

const features = [
    {
        icon: <KeyboardCommandKeyIcon />,
        text: (
            <>
                Jump anywhere with{" "}
                <Box
                    component="kbd"
                    sx={{
                        display: "inline-block",
                        ml: 0.5,
                        px: 1.2,
                        py: 0.35,
                        borderRadius: 5,
                        bgcolor: "#141a2b",
                        border: "1px solid rgba(255,255,255,0.25)",
                        fontSize: 13,
                        fontFamily: "var(--font-jetbrains-mono)",
                    }}
                >
                    Ctrl K
                </Box>
            </>
        ),
    },
    {
        icon: <TuneOutlinedIcon />,
        text: "Live colour, density, radius and layout settings",
    },
    {
        icon: <AccessibilityNewOutlinedIcon />,
        text: "Designed to meet WCAG 2.1 AA",
    },
]

function DashboardPreview() {
    const bars = [38, 58, 46, 75, 62, 92, 82];

    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                maxWidth: 620,
                mx: "auto",
                transform: { xs: "none", md: "rotate(-1deg)" },
                filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.25))",
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    display: "grid",
                    gridTemplateColumns: "22% 1fr",
                    overflow: "hidden",
                    minHeight: 330,
                    borderRadius: 2,
                    bgcolor: "#151a26",
                    border: "1px solid #30394b",
                }}
            >
                <Box sx={{ bgcolor: "#1a2030", p: 1.5 }}>
                    <Stack
                        sx={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 1,
                            mb: 4,
                        }}
                    >
                        <Box
                            sx={{
                                width: 25,
                                height: 25,
                                borderRadius: 1.5,
                                bgcolor: "#4a78f0",
                            }}
                        />

                        <Box
                            sx={{
                                height: 6,
                                width: 45,
                                borderRadius: 5,
                                bgcolor: "#3a4357",
                            }}
                        />
                    </Stack>

                    <Box
                        sx={{
                            height: 25,
                            borderRadius: 1.5,
                            bgcolor: "#2a3f86",
                            mb: 3,
                        }}
                    />

                    {["75%", "60%", "85%", "50%"].map((width, index) => (
                        <Box
                            key={index}
                            sx={{
                                height: 6,
                                width,
                                borderRadius: 5,
                                bgcolor: "#3a4357",
                                mb: 2.5,
                                ml: 1,
                            }}
                        />
                    ))}
                </Box>

                <Box sx={{ p: { xs: 1.5, sm: 2.2 } }}>
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: 1.2,
                            mb: 2,
                        }}
                    >
                        {["#4a78f0", "#f0b030", "#3a4357"].map((color, index) => (
                            <Paper
                                key={index}
                                elevation={0}
                                sx={{
                                    p: 1.5,
                                    height: 72,
                                    bgcolor: "#171d2a",
                                    border: "1px solid #2a3244",
                                    borderRadius: 1.5,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: "55%",
                                        height: 6,
                                        bgcolor: "#3a4357",
                                        borderRadius: 2,
                                        mb: 1.5,
                                    }}
                                />

                                <Box
                                    sx={{
                                        width: "75%",
                                        height: 12,
                                        bgcolor: color,
                                        borderRadius: 1,
                                    }}
                                />
                            </Paper>
                        ))}
                    </Box>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "2fr 1fr",
                            gap: 1.2,
                        }}
                    >
                        <Paper
                            elevation={0}
                            sx={{
                                p: 1.5,
                                minHeight: 205,
                                bgcolor: "#171d2a",
                                border: "1px solid #2a3244",
                                borderRadius: 1.5,
                            }}
                        >
                            <Box
                                sx={{
                                    width: "35%",
                                    height: 6,
                                    bgcolor: "#3a4357",
                                    borderRadius: 2,
                                    mb: 2,
                                }}
                            />

                            <Stack
                                sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "flex-end",
                                    justifyContent: "space-around",
                                    height: 125,
                                    borderBottom: "1px solid #30394b",
                                }}
                            >
                                {bars.map((height, index) => (
                                    <Box
                                        key={index}
                                        sx={{
                                            width: "8%",
                                            height: `${height}%`,
                                            borderRadius: "3px 3px 0 0",
                                            bgcolor: index === 5 ? "#4a78f0" : "#2a3f86",
                                        }}
                                    />
                                ))}
                            </Stack>
                        </Paper>

                        <Paper
                            elevation={0}
                            sx={{
                                p: 1.5,
                                minHeight: 205,
                                bgcolor: "#171d2a",
                                border: "1px solid #2a3244",
                                borderRadius: 1.5,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 65,
                                    height: 65,
                                    borderRadius: "50%",
                                    border: "5px solid #4a78f0",
                                    borderLeftColor: "#30394b",
                                    mx: "auto",
                                    mt: 1,
                                    mb: 3,
                                }}
                            />

                            {[80, 65, 90].map((value, index) => (
                                <LinearProgress
                                    key={index}
                                    variant="determinate"
                                    value={value}
                                    sx={{
                                        height: 5,
                                        mb: 1.5,
                                        borderRadius: 5,
                                        bgcolor: "#30394b",
                                        "& .MuiLinearProgress-bar": {
                                            bgcolor: "#3a4357",
                                            borderRadius: 5,
                                        },
                                    }}
                                />
                            ))}
                        </Paper>
                    </Box>
                </Box>
            </Paper>
        </Box>
    )
}

export default function AuthVisualPanel() {
    return (
        <Box
            sx={{
                position: "relative",
                display: { xs: "none", lg: "flex" },
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "100vh",
                overflow: "hidden",
                color: "#fff",
                background: `
                    radial-gradient(120% 60% at 0% 100%, rgba(190,140,110,.55), transparent 45%),
                    linear-gradient(180deg, #2c52b8 0%, #25479f 55%, #1f3b86 100%)
                `,
                px: { lg: 5, xl: 7.5 },
                pt: 7,
                "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                        "radial-gradient(rgba(255,255,255,.22) 1.2px, transparent 1.6px)",
                    backgroundSize: "26px 26px",
                    maskImage:
                        "linear-gradient(180deg, #000 0%, #000 40%, transparent 70%)",
                    pointerEvents: "none",
                },
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    width: 760,
                    height: 760,
                    borderRadius: "50%",
                    right: -250,
                    top: -420,
                    bgcolor: "rgba(120,150,230,.28)",
                    pointerEvents: "none",
                }}
            />

            <Box sx={{ position: "relative", zIndex: 1, mt: -1 }}>
                <DashboardPreview />
            </Box>

            <Box
                sx={{
                    position: "relative",
                    zIndex: 1,
                    maxWidth: 580,
                    width: "100%",
                    mx: "auto",
                    mt: 5,
                }}
            >
                <Typography
                    component="h2"
                    sx={{
                        fontSize: { lg: 32, xl: 40 },
                        lineHeight: 1.18,
                        fontWeight: 700,
                        letterSpacing: "-0.035em",
                    }}
                >
                    Revenue, people and operations in one calm workspace.
                </Typography>

                <Typography
                    sx={{
                        mt: 2.5,
                        fontSize: 17,
                        lineHeight: 1.6,
                        color: "rgba(255,255,255,.92)",
                    }}
                >
                    Five ready-made dashboards, ten apps and a live customizer,
                    built for teams that review numbers every day.
                </Typography>

                <Box
                    component="ul"
                    sx={{
                        listStyle: "none",
                        m: 0,
                        mt: 5,
                        px: 3,
                        pt: 3,
                        pb: 1,
                        border: "1px solid rgba(255,255,255,.22)",
                        borderBottom: 0,
                        borderRadius: "28px 28px 0 0",
                        bgcolor: "rgba(255,255,255,.1)",
                    }}
                >
                    {features.map((feature, index) => (
                        <Stack
                            component="li"
                            key={index}
                            sx={{
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 2,
                                mb: 2.2,
                                fontSize: 15.5,
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    color: "rgba(255,255,255,.85)",
                                }}
                            >
                                {feature.icon}
                            </Box>

                            <Typography sx={{ fontSize: "inherit", lineHeight: 1.4 }}>
                                {feature.text}
                            </Typography>
                        </Stack>
                    ))}
                </Box>
            </Box>
        </Box>
    )
}