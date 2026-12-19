import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SidebarNavigation from "./SidebarNavigation";

export default function Sidebar({ mobile = false }) {
    return (
        <Box
            component="aside"
            sx={{
                display: mobile ? "flex" : { xs: "none", md: "flex" },
                flexDirection: "column",
                width: mobile ? "100%" : "auto",
                height: "100%",
                minHeight: 0,
                overflow: "hidden",
                p: 2,
                boxSizing: "border-box",
                bgcolor: "background.paper",
                border: mobile ? 0 : 1,
                borderColor: "divider",
                borderRadius: mobile ? 0 : 3,
            }}
        >
            <Stack
                direction="row"
                spacing={1.5}
                sx={{
                    alignItems: "center",
                    flexShrink: 0,
                }}
            >
                <Box
                    sx={{
                        width: 34,
                        height: 34,
                        borderRadius: 2,
                        bgcolor: "primary.main",
                        display: "grid",
                        placeItems: "center",
                        color: "#fff",
                        fontWeight: 800,
                    }}
                >
                    V
                </Box>

                <Typography variant="h6" fontWeight={800}>
                    Velqor
                </Typography>
            </Stack>

            <Box
                sx={{
                    flex: 1,
                    minHeight: 0,
                    overflowY: "auto",
                    mt: 3,
                    overscrollBehaviorY: "contain",
                }}
            >
                <SidebarNavigation />
            </Box>

            <Box sx={{ flexShrink: 0 }}>
                <Divider sx={{ my: 2 }} />

                <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{
                        alignItems: "center",
                    }}
                >
                    <Avatar
                        sx={{
                            width: 38,
                            height: 38,
                            bgcolor: "primary.main",
                            fontSize: 13,
                            fontWeight: 700,
                        }}
                    >
                        LF
                    </Avatar>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" fontWeight={700} noWrap>
                            Lumenfield Inc.
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                            noWrap
                        >
                            Scale plan · 24 seats
                        </Typography>
                    </Box>

                    <ExpandMoreIcon fontSize="small" color="action" />
                </Stack>
            </Box>
        </Box>
    );
}
