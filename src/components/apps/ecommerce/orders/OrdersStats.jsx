import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import AttachMoneyRoundedIcon from "@mui/icons-material/AttachMoneyRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import TrendingDownRoundedIcon from "@mui/icons-material/TrendingDownRounded";

const stats = [
    {
        title: "Total Orders",
        value: "1,248",
        change: "+12%",
        positive: true,
        icon: ShoppingCartOutlinedIcon,
        accent: "#A78BFA",
        iconBackground: "rgba(139, 92, 246, 0.16)",
    },
    {
        title: "Completed",
        value: "892",
        change: "+8%",
        positive: true,
        icon: CheckCircleOutlineRoundedIcon,
        accent: "#34D399",
        iconBackground: "rgba(16, 185, 129, 0.16)",
    },
    {
        title: "Processing",
        value: "212",
        change: "+15%",
        positive: true,
        icon: AccessTimeRoundedIcon,
        accent: "#F59E0B",
        iconBackground: "rgba(245, 158, 11, 0.16)",
    },
    {
        title: "Cancelled",
        value: "144",
        change: "-5%",
        positive: false,
        icon: CancelOutlinedIcon,
        accent: "#FB7185",
        iconBackground: "rgba(244, 63, 94, 0.16)",
    },
    {
        title: "Total Revenue",
        value: "$245,780",
        change: "+18%",
        positive: true,
        icon: AttachMoneyRoundedIcon,
        accent: "#34D399",
        iconBackground: "rgba(16, 185, 129, 0.16)",
    },
];

function StatCard({ stat }) {
    const Icon = stat.icon;
    const TrendIcon = stat.positive
        ? TrendingUpRoundedIcon
        : TrendingDownRoundedIcon;

    return (
        <Box
            sx={{
                minWidth: 0,
                minHeight: 150,
                p: 2.5,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "border-color 0.2s ease, transform 0.2s ease",
                "&:hover": {
                    borderColor: "text.disabled",
                    transform: "translateY(-2px)",
                },
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "#292D38",
                    "&:hover": {
                        borderColor: "#454B5B",
                    },
                },
            }}
        >
            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1.5,
                }}
            >
                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 14,
                        fontWeight: 500,
                        ".dark &": {
                            color: "#B8BECC",
                        },
                    }}
                >
                    {stat.title}
                </Typography>

                <Box
                    sx={{
                        width: 44,
                        height: 44,
                        flexShrink: 0,
                        borderRadius: "14px",
                        bgcolor: stat.iconBackground,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Icon
                        sx={{
                            color: stat.accent,
                            fontSize: 25,
                        }}
                    />
                </Box>
            </Stack>

            <Typography
                sx={{
                    mt: 2,
                    color: "text.primary",
                    fontSize: {
                        xs: 25,
                        sm: 27,
                        xl: 29,
                    },
                    fontWeight: 750,
                    letterSpacing: "-0.7px",
                    lineHeight: 1.2,
                    whiteSpace: "nowrap",
                    ".dark &": {
                        color: "#F8FAFC",
                    },
                }}
            >
                {stat.value}
            </Typography>

            <Stack
                direction="row"
                spacing={0.6}
                sx={{
                    alignItems: "center",
                    mt: 1.2,
                }}
            >
                <TrendIcon
                    sx={{
                        fontSize: 18,
                        color: stat.positive ? "#059669" : "#E11D48",
                        ".dark &": {
                            color: stat.positive ? "#34D399" : "#FB7185",
                        },
                    }}
                />

                <Typography
                    sx={{
                        color: stat.positive ? "#059669" : "#E11D48",
                        fontSize: 13,
                        fontWeight: 700,
                        ".dark &": {
                            color: stat.positive ? "#34D399" : "#FB7185",
                        },
                    }}
                >
                    {stat.change}
                </Typography>

                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 12,
                        ml: 0.4,
                        ".dark &": {
                            color: "#858D9C",
                        },
                    }}
                >
                    vs last month
                </Typography>
            </Stack>
        </Box>
    );
}

export default function OrdersStats() {
    return (
        <Box
            sx={{
                mt: 3.5,
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                    md: "repeat(3, minmax(0, 1fr))",
                    xl: "repeat(5, minmax(0, 1fr))",
                },
                gap: 2,
            }}
        >
            {stats.map((stat) => (
                <StatCard key={stat.title} stat={stat} />
            ))}
        </Box>
    )
}
