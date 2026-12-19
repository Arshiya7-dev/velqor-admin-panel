import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";

export default function StatCard({
    title,
    value,
    icon,
    accent,
    background,
    bars,
    trend,
    comparison,
    highlighted = false,
}) {
    return (
        <Box
            component="article"
            sx={{
                minHeight: 220,
                p: 3,
                borderRadius: "20px",
                background: highlighted ? background : "none",
                bgcolor: highlighted ? undefined : "background.paper",
                color: highlighted ? "#FFFFFF" : "text.primary",
                border: "1px solid",
                borderColor: highlighted
                    ? "transparent"
                    : "divider",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
            }}
        >
            <Stack
                direction="row"
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 1,
                }}
            >
                <Typography
                    sx={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: highlighted ? "#FFFFFF" : "text.secondary",
                    }}
                >
                    {title}
                </Typography>

                <Avatar
                    sx={{
                        width: 34,
                        height: 34,
                        bgcolor: highlighted ? "#FFFFFF" : accent,
                        color: highlighted ? "#34418E" : "#FFFFFF",
                    }}
                >
                    {icon}
                </Avatar>
            </Stack>

            <Typography
                sx={{
                    fontSize: 32,
                    fontWeight: 700,
                    letterSpacing: "-1px",
                    mt: 1.5,
                    color: highlighted ? "#FFFFFF" : "text.primary",
                }}
            >
                {value}
            </Typography>

            <Stack
                direction="row"
                sx={{
                    height: 48,
                    justifyContent: "flex-end",
                    alignItems: "flex-end",
                    gap: "5px",
                    mt: 1,
                    mb: 1.5,
                }}
            >
                {bars.map((height, index) => (
                    <Box
                        key={index}
                        sx={{
                            width: 6,
                            height: `${height}%`,
                            borderRadius: "5px",
                            bgcolor:
                                highlighted && index === bars.length - 1
                                    ? "#FFFFFF"
                                    : accent,
                            opacity:
                                highlighted && index === bars.length - 1
                                    ? 1
                                    : 0.55 + (index / bars.length) * 0.4,
                        }}
                    />
                ))}
            </Stack>

            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    gap: 1,
                    pt: 1.5,
                    borderTop: "1px dashed",
                    borderColor: highlighted
                        ? "rgba(255,255,255,0.2)"
                        : "divider",
                    flexWrap: "wrap",
                }}
            >
                <Box
                    sx={{
                        px: 1.5,
                        py: 0.5,
                        borderRadius: "20px",
                        bgcolor: "rgba(16,185,129,0.12)",
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: highlighted ? "#8BD9BE" : "success.main",
                        }}
                    >
                        {trend}
                    </Typography>
                </Box>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: highlighted
                            ? "rgba(255,255,255,0.9)"
                            : "text.secondary",
                    }}
                >
                    {comparison}
                </Typography>
            </Stack>
        </Box>
    )
}
