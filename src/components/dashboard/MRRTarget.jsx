import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import Link from "next/link";

const currentMRR = 284920;
const targetMRR = 300000;

const progress = Math.min((currentMRR / targetMRR) * 100, 100);
const remaining = Math.max(targetMRR - currentMRR, 0);

const formatCurrency = (value) => `$${value.toLocaleString("en-US")}`;

export default function MRRTarget() {
    return (
        <Box
            sx={{
                height: "100%",
                minHeight: 360,
                p: 3,
                borderRadius: "24px",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",

                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.06)",
                },
            }}
        >
            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 17,
                        fontWeight: 600,
                    }}
                >
                    MRR Target
                </Typography>

                <Box
                    sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "12px",
                        bgcolor: "rgba(99,102,241,0.14)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#6366F1",

                        ".dark &": {
                            color: "#A5B4FC",
                        },
                    }}
                >
                    <TrackChangesIcon />
                </Box>
            </Stack>

            <Box sx={{ mt: 4 }}>
                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 13,
                    }}
                >
                    Monthly revenue target
                </Typography>

                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 30,
                        fontWeight: 700,
                        mt: 1,
                    }}
                >
                    {formatCurrency(targetMRR)}
                </Typography>
            </Box>

            <Box sx={{ mt: 4 }}>
                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 1.5,
                    }}
                >
                    <Typography
                        sx={{
                            color: "primary.main",
                            fontSize: 14,
                            fontWeight: 600,
                        }}
                    >
                        {progress.toFixed(1)}% achieved
                    </Typography>

                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 12,
                        }}
                    >
                        100%
                    </Typography>
                </Stack>

                <LinearProgress
                    variant="determinate"
                    value={progress}
                    sx={{
                        height: 10,
                        borderRadius: 10,
                        bgcolor: "action.selected",

                        "& .MuiLinearProgress-bar": {
                            borderRadius: 10,
                            bgcolor: "#818CF8",
                        },
                    }}
                />
            </Box>

            <Box sx={{ mt: 3 }}>
                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 13,
                    }}
                >
                    Current MRR
                </Typography>

                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 23,
                        fontWeight: 600,
                        mt: 0.5,
                    }}
                >
                    {formatCurrency(currentMRR)}
                </Typography>

                <Link
                    href="/dashboard-projects"
                    style={{
                        textDecoration: "none",
                        display: "block",
                        marginTop: "16px",
                    }}
                >
                    <Box
                        sx={{
                            width: "100%",
                            minHeight: 44,
                            borderRadius: "10px",
                            bgcolor: "#EEF2FF",
                            color: "#4338CA",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 14,
                            fontWeight: 600,
                            cursor: "pointer",
                            transition: "all 0.2s ease",

                            "&:hover": {
                                bgcolor: "#E0E7FF",
                                color: "#312E81",
                            },

                            ".dark &": {
                                bgcolor: "#20263A",
                                color: "#C7D2FE",

                                "&:hover": {
                                    bgcolor: "#2B3450",
                                    color: "#FFFFFF",
                                },
                            },
                        }}
                    >
                        View plan
                    </Box>
                </Link>
            </Box>

            <Box sx={{ flexGrow: 1 }} />

            <Box
                sx={{
                    mt: 3,
                    pt: 2.5,
                    borderTop: "1px dashed",
                    borderColor: "divider",
                }}
            >
                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 13,
                        }}
                    >
                        Remaining to target
                    </Typography>

                    <Typography
                        sx={{
                            color: "success.main",
                            fontSize: 15,
                            fontWeight: 600,
                        }}
                    >
                        {formatCurrency(remaining)}
                    </Typography>
                </Stack>
            </Box>
        </Box>
    )
}
