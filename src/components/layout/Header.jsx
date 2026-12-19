'use client'

import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Popover from "@mui/material/Popover";
import Divider from "@mui/material/Divider";
import ButtonBase from "@mui/material/ButtonBase";
import SearchIcon from "@mui/icons-material/Search";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import ThemeToggle from "./ThemeToggle";
import NotificationPopover from "./NotificationPopover";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

const ADMIN_EMAIL = "arshiya.hasanii1386@gmail.com";

const socialLinks = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/arshiya_dev",
        icon: <InstagramIcon />,
        color: "#E1306C",
        background: "rgba(225, 48, 108, 0.12)",
    },
    {
        name: "LinkedIn",
        href: "https://linkedin.com/in/arshiya-hasani/",
        icon: <LinkedInIcon />,
        color: "#0A66C2",
        background: "rgba(10, 102, 194, 0.12)",
    },
    {
        name: "GitHub",
        href: "https://github.com/Arshiya7-dev",
        icon: <GitHubIcon />,
        color: "#24292F",
        background: "rgba(36, 41, 47, 0.10)",
    },
];

function getInitials(firstName, lastName) {
    const first = firstName?.trim()?.[0] || "";
    const last = lastName?.trim()?.[0] || "";

    return `${first}${last}`.toUpperCase() || "A";
}

export default function Header({ onMenuClick }) {
    const [admin, setAdmin] = useState({
        firstName: "",
        lastName: "",
        email: ADMIN_EMAIL,
    });

    const [profileAnchor, setProfileAnchor] = useState(null);

    useEffect(() => {
        let isMounted = true;

        async function loadAdminProfile() {
            try {
                const {
                    data: { user },
                    error: authError,
                } = await supabase.auth.getUser();

                if (authError) throw authError;
                if (!user || !isMounted) return;

                const { data: profile, error: profileError } = await supabase
                    .from("profiles")
                    .select("first_name, last_name")
                    .eq("id", user.id)
                    .maybeSingle();

                if (profileError) throw profileError;
                if (!isMounted) return;

                setAdmin({
                    firstName:
                        profile?.first_name ||
                        user.user_metadata?.first_name ||
                        "",
                    lastName:
                        profile?.last_name ||
                        user.user_metadata?.last_name ||
                        "",
                    email: ADMIN_EMAIL,
                });
            } catch (error) {
                console.error("Header profile loading error:", error);
            }
        }

        loadAdminProfile();

        return () => {
            isMounted = false;
        };
    }, []);

    const fullName =
        `${admin.firstName} ${admin.lastName}`.trim() || "Administrator";

    const initials = getInitials(admin.firstName, admin.lastName);

    const handleProfileOpen = (event) => {
        setProfileAnchor(event.currentTarget);
    };

    const handleProfileClose = () => {
        setProfileAnchor(null);
    };

    const profileOpen = Boolean(profileAnchor);

    return (
        <Box
            component="header"
            sx={{
                width: "100%",
                minHeight: 72,
                px: { xs: 1.5, sm: 2, md: 3 },
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: { xs: 1, sm: 2 },
                borderBottom: 1,
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <IconButton
                onClick={onMenuClick}
                aria-label="Open navigation menu"
                title="Open menu"
                sx={{
                    display: { xs: "inline-flex", md: "none" },
                    flexShrink: 0,
                    color: "text.primary",
                }}
            >
                <MenuRoundedIcon />
            </IconButton>

            <Box
                sx={{
                    flex: 1,
                    maxWidth: 420,
                    minWidth: 0,
                }}
            >
                <TextField
                    fullWidth
                    size="small"
                    placeholder="Search or jump to..."
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon
                                        sx={{
                                            color: "text.secondary",
                                            fontSize: 21,
                                        }}
                                    />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <Box
                                        sx={{
                                            display: { xs: "none", sm: "block" },
                                            px: 1,
                                            py: 0.4,
                                            border: 1,
                                            borderColor: "divider",
                                            borderRadius: 1,
                                            color: "text.secondary",
                                            fontSize: 11,
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        Ctrl K
                                    </Box>
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            bgcolor: "background.default",
                        },
                    }}
                />
            </Box>

            <Stack
                direction="row"
                spacing={{ xs: 0.25, sm: 1.5 }}
                sx={{
                    alignItems: "center",
                    flexShrink: 0,
                }}
            >
                <ThemeToggle />

                <NotificationPopover />

                <IconButton
                    aria-label="Customize appearance"
                    title="Customize appearance"
                    sx={{
                        display: { xs: "none", sm: "inline-flex" },
                        color: "text.secondary",
                    }}
                >
                    <TuneOutlinedIcon />
                </IconButton>

                <ButtonBase
                    onClick={handleProfileOpen}
                    aria-label="Open admin profile"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: { xs: 0, sm: 1.2 },
                        px: { xs: 0.3, sm: 1 },
                        py: 0.7,
                        borderRadius: 2,
                        textAlign: "left",
                        "&:hover": {
                            bgcolor: "action.hover",
                        },
                    }}
                >
                    <Avatar
                        src="/Image/Arshiya.png"
                        alt="Arshiya"
                        sx={{
                            width: 38,
                            height: 38,
                            bgcolor: "primary.main",
                            fontSize: 14,
                            fontWeight: 700,
                        }}
                    >
                        {initials}
                    </Avatar>

                    <Box
                        sx={{
                            display: { xs: "none", sm: "block" },
                            minWidth: 0,
                        }}
                    >
                        <Typography
                            variant="body2"
                            fontWeight={700}
                            noWrap
                            sx={{ maxWidth: 150 }}
                        >
                            {fullName}
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                            noWrap
                        >
                            Administrator
                        </Typography>
                    </Box>

                    <KeyboardArrowDownRoundedIcon
                        sx={{
                            display: { xs: "none", sm: "block" },
                            color: "text.secondary",
                            fontSize: 20,
                        }}
                    />
                </ButtonBase>
            </Stack>

            <Popover
                open={profileOpen}
                anchorEl={profileAnchor}
                onClose={handleProfileClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
                slotProps={{
                    paper: {
                        sx: {
                            mt: 1.5,
                            width: 320,
                            maxWidth: "calc(100vw - 24px)",
                            borderRadius: 3,
                            border: 1,
                            borderColor: "divider",
                            boxShadow: 8,
                            overflow: "hidden",
                        },
                    },
                }}
            >
                <Box sx={{ p: 2.5 }}>
                    <Stack
                        direction="row"
                        spacing={2}
                        sx={{ alignItems: "center" }}
                    >
                        <Avatar
                            src="/Image/Arshiya.png"
                            alt="Arshiya"
                            sx={{
                                width: 64,
                                height: 64,
                                bgcolor: "primary.main",
                                fontSize: 20,
                                fontWeight: 700,
                            }}
                        >
                            {initials}
                        </Avatar>

                        <Box sx={{ minWidth: 0, flex: 1 }}>
                            <Typography
                                variant="subtitle1"
                                fontWeight={700}
                                noWrap
                            >
                                {fullName}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                            >
                                Administrator
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                noWrap
                                sx={{ mt: 0.4 }}
                            >
                                {ADMIN_EMAIL}
                            </Typography>
                        </Box>
                    </Stack>

                    <Divider sx={{ my: 2.5 }} />

                    <Typography
                        variant="caption"
                        color="text.secondary"
                        fontWeight={700}
                        sx={{
                            display: "block",
                            mb: 1.5,
                            textTransform: "uppercase",
                            letterSpacing: 0.7,
                        }}
                    >
                        Find me on
                    </Typography>

                    <Stack direction="row" spacing={1.5}>
                        {socialLinks.map((social) => (
                            <IconButton
                                key={social.name}
                                component="a"
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                                title={social.name}
                                sx={{
                                    width: 42,
                                    height: 42,
                                    borderRadius: 2,
                                    color: social.color,
                                    bgcolor: social.background,
                                    "&:hover": {
                                        bgcolor: social.background,
                                        filter: "brightness(0.94)",
                                    },
                                }}
                            >
                                {social.icon}
                            </IconButton>
                        ))}
                    </Stack>

                    <Divider sx={{ my: 2.5 }} />

                    <Box sx={{ textAlign: "center" }}>
                        <Typography variant="body2" fontWeight={600}>
                            Designed & developed by me.
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            Velqor Admin Panel
                        </Typography>
                    </Box>
                </Box>
            </Popover>
        </Box>
    );
}