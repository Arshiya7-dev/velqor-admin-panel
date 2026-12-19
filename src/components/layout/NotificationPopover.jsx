'use client'

import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Popover from "@mui/material/Popover";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";

const notifications = [
    {
        id: 1,
        title: "Invoice INV-2481 was paid by Tidewell Insurance",
        time: "8 minutes ago",
        icon: <DescriptionOutlinedIcon />,
        color: "#6EE7B7",
        background: "#064E3B",
        href: "/invoices",
    },
    {
        id: 2,
        title: "Ticket #3107 breached its 4-hour SLA",
        time: "42 minutes ago",
        icon: <ReportProblemOutlinedIcon />,
        color: "#FCA5A5",
        background: "#7F1D1D",
        href: "/tickets",
    },
    {
        id: 3,
        title: "Priya Raman invited 4 teammates to Finance",
        time: "2 hours ago",
        initials: "PR",
        color: "#93C5FD",
        background: "#172554",
        href: "/team",
    },
]

export default function NotificationPopover() {
    const [anchorEl, setAnchorEl] = useState(null);

    const isOpen = Boolean(anchorEl);

    const handleOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <>
            <IconButton
                onClick={handleOpen}
                aria-label="Notifications"
                title="Notifications"
            >
                <Badge badgeContent={3} color="error">
                    <NotificationsNoneOutlinedIcon />
                </Badge>
            </IconButton>

            <Popover
                open={isOpen}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <Box
                    sx={{
                        width: 340,
                        p: 2.5,
                    }}
                >
                    <Stack
                        direction="row"
                        sx={{
                            alignItems: "center",
                            justifyContent: "space-between",
                            mb: 2,
                        }}
                    >
                        <Typography fontWeight={700}>
                            Notifications
                        </Typography>

                        <Box
                            sx={{
                                px: 1.25,
                                py: 0.5,
                                borderRadius: "999px",
                                bgcolor: "#172554",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: "#93C5FD",
                                }}
                            >
                                3 New
                            </Typography>
                        </Box>
                    </Stack>

                    <Box
                        sx={{
                            borderBottom: 1,
                            borderColor: "gray",
                            mb: 2,
                        }}
                    />

                    <Stack spacing={2.5}>
                        {notifications.map((notification) => (
                            <Box
                                key={notification.id}
                                component="a"
                                href={notification.href}
                                onClick={handleClose}
                                sx={{
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: 1.5,
                                    textDecoration: "none",
                                    color: "inherit",
                                    cursor: "pointer",
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 36,
                                        height: 36,
                                        flexShrink: 0,
                                        borderRadius: "50%",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        bgcolor: notification.background,
                                        color: notification.color,
                                    }}
                                >
                                    {notification.initials ? (
                                        <Typography
                                            sx={{
                                                fontSize: 11,
                                                fontWeight: 700,
                                                color: notification.color,
                                            }}
                                        >
                                            {notification.initials}
                                        </Typography>
                                    ) : (
                                        notification.icon
                                    )}
                                </Box>

                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            fontWeight: 600,
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        {notification.title}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            mt: 0.5,
                                            fontSize: 11,
                                            color: "text.secondary",
                                        }}
                                    >
                                        {notification.time}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Stack>

                    <Box
                        sx={{
                            borderTop: 1,
                            borderColor: "gray",
                            mt: 2.5,
                            pt: 2,
                            textAlign: "center",
                        }}
                    >
                        <Typography
                            component="a"
                            href="/notifications"
                            onClick={handleClose}
                            sx={{
                                display: "block",
                                color: "#60A5FA",
                                fontSize: 12,
                                fontWeight: 600,
                                textDecoration: "underline",
                                cursor: "pointer",
                            }}
                        >
                            View all notifications
                        </Typography>
                    </Box>
                </Box>
            </Popover>
        </>
    )
}
