import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const cohorts = [
    { month: "Jun 2026", customers: 412, retention: [100, 91, 86, 83, 80, 78] },
    { month: "Jul 2026", customers: 438, retention: [100, 93, 88, 85, 82, null] },
    { month: "Aug 2026", customers: 455, retention: [100, 90, 85, 81, null, null] },
    { month: "Sep 2026", customers: 471, retention: [100, 94, 90, null, null, null] },
    { month: "Oct 2026", customers: 503, retention: [100, 92, null, null, null, null] },
    { month: "Nov 2026", customers: 529, retention: [100, null, null, null, null, null] },
]

const months = ["M0", "M1", "M2", "M3", "M4", "M5"]

const retentionColors = [
    "#BAE6FD",
    "#7DD3FC",
    "#38BDF8",
    "#0284C7",
    "#075985",
]

const getRetentionColor = (value) => {
    if (value === null) return "transparent";

    const index = Math.min(
        Math.floor(((value - 75) / 25) * retentionColors.length),
        retentionColors.length - 1
    )

    return retentionColors[Math.max(index, 0)]
}

export default function CohortRetention() {
    return (
        <Box
            sx={{
                width: "calc(100% - 20px)",
                mx: "auto",
                mt: 5,
                p: 3,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "24px",

                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.06)",
                },
            }}
        >
            <Stack
                direction={{ xs: "column", sm: "row" }}
                sx={{
                    alignItems: { xs: "flex-start", sm: "center" },
                    justifyContent: "space-between",
                    gap: 2,
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            color: "text.primary",
                            fontSize: 18,
                            fontWeight: 700,
                        }}
                    >
                        Cohort retention
                    </Typography>

                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 12,
                            mt: 0.7,
                        }}
                    >
                        Share of customers still subscribed, by signup month
                    </Typography>
                </Box>

                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        gap: 1,
                        flexWrap: "wrap",
                    }}
                >
                    <Typography sx={{ color: "text.secondary", fontSize: 11 }}>
                        75%
                    </Typography>

                    {retentionColors.map((color, index) => (
                        <Box
                            key={index}
                            sx={{
                                width: 11,
                                height: 11,
                                bgcolor: color,
                                borderRadius: "2px",
                            }}
                        />
                    ))}

                    <Typography sx={{ color: "text.secondary", fontSize: 11 }}>
                        100%
                    </Typography>
                </Stack>
            </Stack>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "minmax(125px, 1.5fr) repeat(6, minmax(38px, 1fr))",
                        sm: "minmax(180px, 1.8fr) repeat(6, minmax(55px, 1fr))",
                    },
                    columnGap: 1.5,
                    rowGap: 1.5,
                    mt: 4,
                    alignItems: "center",
                    overflowX: "auto",
                }}
            >
                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 12,
                        fontWeight: 600,
                    }}
                >
                    Cohort
                </Typography>

                {months.map((month) => (
                    <Typography
                        key={month}
                        sx={{
                            color: "text.secondary",
                            fontSize: 12,
                            fontWeight: 600,
                            textAlign: "center",
                        }}
                    >
                        {month}
                    </Typography>
                ))}

                {cohorts.map((cohort) => (
                    <Box
                        key={cohort.month}
                        sx={{ display: "contents" }}
                    >
                        <Box>
                            <Typography
                                sx={{
                                    color: "text.primary",
                                    fontSize: 12,
                                    fontWeight: 600,
                                }}
                            >
                                {cohort.month}
                            </Typography>

                            <Typography
                                sx={{
                                    color: "text.secondary",
                                    fontSize: 10,
                                    mt: 0.4,
                                }}
                            >
                                {cohort.customers} customers
                            </Typography>
                        </Box>

                        {cohort.retention.map((value, index) => (
                            <Box
                                key={`${cohort.month}-${index}`}
                                sx={{
                                    height: 38,
                                    borderRadius: "6px",
                                    bgcolor: getRetentionColor(value),
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                {value !== null && (
                                    <Typography
                                        sx={{
                                            color: value >= 85 ? "#FFFFFF" : "#172033",
                                            fontSize: 12,
                                            fontWeight: 700,
                                        }}
                                    >
                                        {value}%
                                    </Typography>
                                )}
                            </Box>
                        ))}
                    </Box>
                ))}
            </Box>
        </Box>
    )
}