'use client'

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import Collapse from "@mui/material/Collapse";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ViewKanbanOutlinedIcon from "@mui/icons-material/ViewKanbanOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";
import HowToRegOutlinedIcon from "@mui/icons-material/HowToRegOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

const dashboardItems = [
    {
        label: "SaaS Revenue",
        icon: <DashboardOutlinedIcon />,
        href: "/dashboard",
    },
    {
        label: "HR & Payroll",
        icon: <PeopleAltOutlinedIcon />,
        href: "/hr-payroll",
    },
    {
        label: "Clinic",
        icon: <LocalHospitalOutlinedIcon />,
        href: "/clinic",
    },
    {
        label: "Logistics",
        icon: <LocalShippingOutlinedIcon />,
        href: "/logistics",
    },
    {
        label: "Project Ops",
        icon: <AssignmentOutlinedIcon />,
        href: "/project-ops",
    },
]

const appItems = [
    {
        label: "eCommerce",
        icon: <StorefrontOutlinedIcon />,
        activePrefix: "/apps/ecommerce",
        children: [
            {
                label: "Products",
                href: "/apps/ecommerce/products",
                icon: <Inventory2OutlinedIcon />,
            },
            {
                label: "Product Details",
                href: "/apps/ecommerce/product-details",
                icon: <DescriptionOutlinedIcon />,
            },
            {
                label: "Orders",
                href: "/apps/ecommerce/orders",
                icon: <ReceiptLongOutlinedIcon />,
            },
        ],
    },
    {
        label: "Email",
        icon: <EmailOutlinedIcon />,
        href: "/apps/email",
        badge: "12",
    },
    {
        label: "Chat",
        icon: <ChatOutlinedIcon />,
        href: "/apps/chat",
    },
    {
        label: "Calendar",
        icon: <CalendarMonthOutlinedIcon />,
        href: "/apps/calendar",
    },
    {
        label: "Kanban",
        icon: <ViewKanbanOutlinedIcon />,
        href: "/apps/kanban",
    },
]

const pageItems = [
    {
        label: "Account",
        icon: <AccountCircleOutlinedIcon />,
        activePrefix: "/pages/account",
        children: [
            {
                label: "Profile",
                href: "/pages/account/profile",
                icon: <PersonOutlineOutlinedIcon />,
            },
            {
                label: "Login",
                href: "/",
                icon: <LoginOutlinedIcon />,
            },
            {
                label: "Register",
                href: "/?mode=register",
                icon: <HowToRegOutlinedIcon />,
            },
        ],
    },
];

function ExpandableMenu({ item, pathname }) {
    const isInSection = pathname.startsWith(item.activePrefix);

    const [open, setOpen] = useState(isInSection);

    useEffect(() => {
        if (isInSection) {
            setOpen(true);
        }
    }, [isInSection]);

    return (
        <Box>
            <ListItemButton
                onClick={() => setOpen((prev) => !prev)}
                sx={{
                    minHeight: 44,
                    px: 1.5,
                    mb: 0.5,
                    borderRadius: 2,
                    color: isInSection ? "primary.main" : "text.secondary",
                    "&:hover": {
                        bgcolor: "action.hover",
                    },
                }}
            >
                <ListItemIcon
                    sx={{
                        minWidth: 36,
                        color: "inherit",
                    }}
                >
                    {item.icon}
                </ListItemIcon>

                <ListItemText
                    primary={item.label}
                    slotProps={{
                        primary: {
                            fontSize: 13,
                            fontWeight: isInSection ? 700 : 500,
                        },
                    }}
                />

                {open ? (
                    <ExpandLessIcon fontSize="small" />
                ) : (
                    <ExpandMoreIcon fontSize="small" />
                )}
            </ListItemButton>

            <Collapse in={open} timeout="auto" unmountOnExit>
                <List disablePadding>
                    {item.children.map((child) => {
                        const isActive = pathname === child.href;

                        return (
                            <ListItemButton
                                key={child.label}
                                component={Link}
                                href={child.href}
                                selected={isActive}
                                sx={{
                                    minHeight: 38,
                                    pl: 6.5,
                                    pr: 1.5,
                                    mb: 0.5,
                                    borderRadius: 2,
                                    color: isActive
                                        ? "primary.main"
                                        : "text.secondary",
                                    "&.Mui-selected": {
                                        bgcolor: "action.selected",
                                        color: "primary.main",
                                    },
                                    "&.Mui-selected:hover": {
                                        bgcolor: "action.selected",
                                    },
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 30,
                                        color: "inherit",
                                    }}
                                >
                                    {child.icon}
                                </ListItemIcon>

                                <ListItemText
                                    primary={child.label}
                                    slotProps={{
                                        primary: {
                                            fontSize: 12.5,
                                            fontWeight: isActive ? 700 : 500,
                                        },
                                    }}
                                />
                            </ListItemButton>
                        );
                    })}
                </List>
            </Collapse>
        </Box>
    );
}

function SidebarSection({ title, items, pathname }) {
    return (
        <Box sx={{ mb: 3 }}>
            <Typography
                variant="overline"
                color="text.secondary"
                sx={{
                    px: 1.5,
                    fontWeight: 700,
                }}
            >
                {title}
            </Typography>

            <List disablePadding sx={{ mt: 1 }}>
                {items.map((item) => {
                    if (item.children) {
                        return (
                            <Box key={item.label}>
                                <ExpandableMenu
                                    item={item}
                                    pathname={pathname}
                                />
                            </Box>
                        );
                    }

                    const isActive = item.href === pathname;

                    return (
                        <ListItemButton
                            key={item.label}
                            component={Link}
                            href={item.href}
                            selected={isActive}
                            sx={{
                                minHeight: 44,
                                px: 1.5,
                                mb: 0.5,
                                borderRadius: 2,
                                color: isActive
                                    ? "primary.main"
                                    : "text.secondary",
                                "&.Mui-selected": {
                                    bgcolor: "action.selected",
                                    color: "primary.main",
                                },
                                "&.Mui-selected:hover": {
                                    bgcolor: "action.selected",
                                },
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    minWidth: 36,
                                    color: "inherit",
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>

                            <ListItemText
                                primary={item.label}
                                slotProps={{
                                    primary: {
                                        fontSize: 13,
                                        fontWeight: isActive ? 700 : 500,
                                    },
                                }}
                            />

                            {item.badge && (
                                <Chip
                                    label={item.badge}
                                    size="small"
                                    color="primary"
                                    sx={{
                                        height: 22,
                                        fontSize: 11,
                                    }}
                                />
                            )}
                        </ListItemButton>
                    );
                })}
            </List>
        </Box>
    );
}

export default function SidebarNavigation() {
    const pathname = usePathname();

    return (
        <>
            <SidebarSection
                title="Dashboards"
                items={dashboardItems}
                pathname={pathname}
            />

            <SidebarSection
                title="Apps"
                items={appItems}
                pathname={pathname}
            />

            <SidebarSection
                title="Pages"
                items={pageItems}
                pathname={pathname}
            />
        </>
    )
}