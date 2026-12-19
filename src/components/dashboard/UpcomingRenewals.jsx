import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";

const renewals = [
    {
        initials: "AR",
        name: "Arclight Robotics",
        plan: "Scale · annual",
        amount: "$4,188",
        date: "Nov 26 · 5 days",
        color: "#60A5FA",
        background: "rgba(37,99,235,0.2)",
    },
    {
        initials: "QL",
        name: "Quillstone Labs",
        plan: "Enterprise · annual",
        amount: "$28,800",
        date: "Dec 2 · 11 days",
        color: "#FDBA74",
        background: "rgba(194,65,12,0.2)",
    },
    {
        initials: "SM",
        name: "Saltmarsh Media",
        plan: "Growth · annual",
        amount: "$1,548",
        date: "Dec 5 · 14 days",
        color: "#86EFAC",
        background: "rgba(22,163,74,0.18)",
    },
    {
        initials: "KA",
        name: "Kestrel Aerial Survey",
        plan: "Scale · annual",
        amount: "$4,188",
        date: "Dec 9 · 18 days",
        color: "#FCA5A5",
        background: "rgba(220,38,38,0.18)",
    },
    {
        initials: "TI",
        name: "Tidewell Insurance",
        plan: "Enterprise · annual",
        amount: "$31,200",
        date: "Dec 14 · 23 days",
        color: "#A5B4FC",
        background: "rgba(49,46,129,0.3)",
    },
];

export default function UpcomingRenewals() {
    return (
        <Box
            sx={{
                minHeight: 500,
                height: "100%",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "24px",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",

                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.06)",
                },
            }}
        >
            <Box sx={{ px: 3, pt: 3, pb: 2 }}>
                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 18,
                        fontWeight: 600,
                    }}
                >
                    Upcoming renewals
                </Typography>

                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 12,
                        mt: 0.7,
                    }}
                >
                    Annual contracts due in the next 30 days
                </Typography>
            </Box>

            <Divider sx={{ borderColor: "divider" }} />

            {renewals.map((item) => (
                <Box key={item.initials}>
                    <Stack
                        direction="row"
                        sx={{
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 1,
                            px: 2.5,
                            py: 2,
                            minHeight: 78,
                        }}
                    >
                        <Stack
                            direction="row"
                            sx={{
                                alignItems: "center",
                                gap: 1.5,
                                minWidth: 0,
                                flex: 1,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 40,
                                    height: 40,
                                    flexShrink: 0,
                                    borderRadius: "10px",
                                    bgcolor: item.background,
                                    display: "grid",
                                    placeItems: "center",
                                    color: item.color,
                                    fontSize: 13,
                                    fontWeight: 700,
                                }}
                            >
                                {item.initials}
                            </Box>

                            <Box sx={{ minWidth: 0 }}>
                                <Typography
                                    noWrap
                                    sx={{
                                        color: "text.primary",
                                        fontSize: 13,
                                        fontWeight: 600,
                                    }}
                                >
                                    {item.name}
                                </Typography>

                                <Typography
                                    noWrap
                                    sx={{
                                        color: "text.secondary",
                                        fontSize: 11,
                                        mt: 0.5,
                                    }}
                                >
                                    {item.plan}
                                </Typography>
                            </Box>
                        </Stack>

                        <Box
                            sx={{
                                flexShrink: 0,
                                textAlign: "right",
                            }}
                        >
                            <Typography
                                sx={{
                                    color: "text.primary",
                                    fontSize: 13,
                                    fontWeight: 600,
                                }}
                            >
                                {item.amount}
                            </Typography>

                            <Typography
                                sx={{
                                    color: "text.secondary",
                                    fontSize: 11,
                                    mt: 0.5,
                                }}
                            >
                                {item.date}
                            </Typography>
                        </Box>
                    </Stack>

                    <Divider sx={{ borderColor: "divider" }} />
                </Box>
            ))}

            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                    mt: "auto",
                    px: 3,
                    py: 4.5,
                    minHeight: 110,
                    bgcolor: "action.hover",

                    ".dark &": {
                        bgcolor: "rgba(255,255,255,0.045)",
                    },
                }}
            >
                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 13,
                        fontWeight: 500,
                    }}
                >
                    Total due in 30 days
                </Typography>

                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 19,
                        fontWeight: 700,
                    }}
                >
                    $69,924
                </Typography>
            </Stack>
        </Box>
    )
}
