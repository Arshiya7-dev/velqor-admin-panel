import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const milestones = [
    {
        status: "Completed · Oct 31",
        title: "Discovery and research",
        description: "14 customer interviews, pricing page audit.",
        color: "#22C55E",
    },
    {
        status: "Completed · Nov 14",
        title: "New invoice engine",
        description: "Multi-currency and tax rules live for EU accounts.",
        color: "#22C55E",
    },
    {
        status: "In progress · due Nov 25",
        title: "Billing settings redesign",
        description: "Payment methods, invoices and plan changes in one place.",
        color: "#3B82F6",
    },
    {
        status: "Planned · Dec 12",
        title: "Public launch",
        description: "Rollout to all workspaces with in-app announcement.",
        color: "#6B7280",
    },
];

const blockers = [
    {
        title: "Tax API sandbox down for 2 days",
        description: "Blocks 3 stories · owner Kenji Watanabe",
        priority: "High",
        color: "#F87171",
        background: "rgba(248, 113, 113, 0.10)",
        icon: "warning",
    },
    {
        title: "Legal review of new terms pending",
        description: "Needed before launch · owner Priya Raman",
        priority: "Medium",
        color: "#F59E0B",
        background: "rgba(245, 158, 11, 0.10)",
        icon: "clock",
    },
    {
        title: "Designer out Dec 1 – Dec 3",
        description: "Hand-off planned · owner Grace Liu",
        priority: "Low",
        color: "#60A5FA",
        background: "rgba(96, 165, 250, 0.10)",
        icon: "person",
    },
];

const cardSx = {
    minWidth: 0,
    height: "100%",
    p: { xs: 2.5, md: 3 },
    bgcolor: "background.paper",
    border: "1px solid",
    borderColor: "divider",
    borderRadius: "24px",
    ".dark &": {
        bgcolor: "#171A22",
        borderColor: "#292D38",
    },
};

function MilestonesCard() {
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
                    Milestones
                </Typography>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: "text.secondary",
                    }}
                >
                    Billing revamp project
                </Typography>
            </Stack>

            <Box
                sx={{
                    position: "relative",
                    mt: 3.75,
                    pl: 0.5,
                    "&::before": {
                        content: '""',
                        position: "absolute",
                        left: "9px",
                        top: "9px",
                        bottom: "9px",
                        width: "2px",
                        bgcolor: "divider",
                        ".dark &": {
                            bgcolor: "#424957",
                        },
                    },
                }}
            >
                <Stack spacing={3}>
                    {milestones.map((milestone) => (
                        <Stack
                            key={milestone.title}
                            direction="row"
                            spacing={2}
                            sx={{
                                position: "relative",
                                alignItems: "flex-start",
                            }}
                        >
                            <Box
                                sx={{
                                    width: 12,
                                    height: 12,
                                    mt: "4px",
                                    borderRadius: "50%",
                                    bgcolor: milestone.color,
                                    border: "2px solid",
                                    borderColor: "background.paper",
                                    boxSizing: "content-box",
                                    flexShrink: 0,
                                    zIndex: 1,
                                    ".dark &": {
                                        borderColor: "#171A22",
                                    },
                                }}
                            />

                            <Stack
                                spacing={0.65}
                                sx={{
                                    minWidth: 0,
                                    flex: 1,
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 11,
                                        color: "text.secondary",
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {milestone.status}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        fontWeight: 600,
                                        color: "text.primary",
                                        lineHeight: 1.5,
                                    }}
                                >
                                    {milestone.title}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 11,
                                        color: "text.secondary",
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {milestone.description}
                                </Typography>
                            </Stack>
                        </Stack>
                    ))}
                </Stack>
            </Box>
        </Box>
    );
}

function BlockerRow({ blocker }) {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                minWidth: 0,
                py: 2,
            }}
        >
            <Box
                sx={{
                    width: 36,
                    height: 36,
                    borderRadius: "8px",
                    bgcolor: blocker.background,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                }}
            >
                <Typography
                    sx={{
                        fontSize: 19,
                        fontWeight: 600,
                        color: blocker.color,
                        lineHeight: 1,
                    }}
                >
                    {blocker.icon === "warning"
                        ? "⚠"
                        : blocker.icon === "clock"
                            ? "◷"
                            : "♙"}
                </Typography>
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                    sx={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "text.primary",
                        lineHeight: 1.5,
                    }}
                >
                    {blocker.title}
                </Typography>

                <Typography
                    sx={{
                        fontSize: 11,
                        color: "text.secondary",
                        lineHeight: 1.5,
                    }}
                >
                    {blocker.description}
                </Typography>
            </Box>

            <Box
                sx={{
                    px: 1.25,
                    py: 0.6,
                    borderRadius: "7px",
                    bgcolor: blocker.background,
                    flexShrink: 0,
                }}
            >
                <Typography
                    sx={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: blocker.color,
                    }}
                >
                    {blocker.priority}
                </Typography>
            </Box>
        </Box>
    );
}

function BlockersRisksCard() {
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
                    Blockers and risks
                </Typography>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: "text.secondary",
                    }}
                >
                    Raised in standup this week
                </Typography>
            </Stack>

            <Box
                sx={{
                    width: "100%",
                    height: "1px",
                    bgcolor: "divider",
                    mt: 2.5,
                }}
            />

            <Stack spacing={0}>
                {blockers.map((blocker, index) => (
                    <Box
                        key={blocker.title}
                        sx={{
                            borderBottom:
                                index !== blockers.length - 1
                                    ? "1px solid"
                                    : "none",
                            borderColor: "divider",
                        }}
                    >
                        <BlockerRow blocker={blocker} />
                    </Box>
                ))}
            </Stack>
        </Box>
    );
}

export default function ProjectOpsDetails() {
    return (
        <Box
            sx={{
                mt: 2.5,
                mb: 3,
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    lg: "minmax(0, 4fr) minmax(0, 6fr)",
                },
                gap: 3,
                alignItems: "stretch",
            }}
        >
            <MilestonesCard />
            <BlockersRisksCard />
        </Box>
    )
}
