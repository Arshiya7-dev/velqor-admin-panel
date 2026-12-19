'use client'

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import InputAdornment from "@mui/material/InputAdornment";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import SearchIcon from "@mui/icons-material/Search";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

const searchItems = [
    {
        label: "SaaS Revenue",
        category: "Dashboards",
        href: "/dashboard",
        keywords: "revenue saas subscription mrr",
        icon: <DashboardOutlinedIcon />,
    },
    {
        label: "HR & Payroll",
        category: "Dashboards",
        href: "/hr-payroll",
        keywords: "human resources employees payroll",
        icon: <DashboardOutlinedIcon />,
    },
    {
        label: "Clinic",
        category: "Dashboards",
        href: "/clinic",
        keywords: "health hospital medical patients",
        icon: <DashboardOutlinedIcon />,
    },
    {
        label: "Logistics",
        category: "Dashboards",
        href: "/logistics",
        keywords: "shipping delivery fleet shipments",
        icon: <DashboardOutlinedIcon />,
    },
    {
        label: "Project Ops",
        category: "Dashboards",
        href: "/project-ops",
        keywords: "projects operations sprint tasks",
        icon: <DashboardOutlinedIcon />,
    },
    {
        label: "Products",
        category: "Apps · eCommerce",
        href: "/apps/ecommerce/products",
        keywords: "shop inventory items ecommerce",
        icon: <AppsOutlinedIcon />,
    },
    {
        label: "Product Details",
        category: "Apps · eCommerce",
        href: "/apps/ecommerce/product-details",
        keywords: "product information details",
        icon: <AppsOutlinedIcon />,
    },
    {
        label: "Orders",
        category: "Apps · eCommerce",
        href: "/apps/ecommerce/orders",
        keywords: "purchases sales orders ecommerce",
        icon: <AppsOutlinedIcon />,
    },
    {
        label: "Email",
        category: "Apps",
        href: "/apps/email",
        keywords: "mail inbox messages",
        icon: <AppsOutlinedIcon />,
    },
    {
        label: "Chat",
        category: "Apps",
        href: "/apps/chat",
        keywords: "conversation messages communication",
        icon: <AppsOutlinedIcon />,
    },
    {
        label: "Calendar",
        category: "Apps",
        href: "/apps/calendar",
        keywords: "schedule events dates",
        icon: <AppsOutlinedIcon />,
    },
    {
        label: "Kanban",
        category: "Apps",
        href: "/apps/kanban",
        keywords: "board tasks workflow",
        icon: <AppsOutlinedIcon />,
    },
    {
        label: "Profile",
        category: "Pages · Account",
        href: "/pages/account/profile",
        keywords: "account admin personal information",
        icon: <PersonOutlineOutlinedIcon />,
    },
    {
        label: "Login",
        category: "Pages · Account",
        href: "/",
        keywords: "sign in authentication",
        icon: <PersonOutlineOutlinedIcon />,
    },
    {
        label: "Register",
        category: "Pages · Account",
        href: "/?mode=register",
        keywords: "sign up create account",
        icon: <PersonOutlineOutlinedIcon />,
    },
]

const categoryOrder = ["Dashboards", "Apps", "Apps · eCommerce", "Pages · Account"];

export default function GlobalSearch() {
    const router = useRouter();
    const inputRef = useRef(null);

    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);

    const filteredItems = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        if (!normalizedQuery) return searchItems;

        return searchItems.filter((item) => {
            const searchableText =
                `${item.label} ${item.category} ${item.keywords}`.toLowerCase();

            return searchableText.includes(normalizedQuery);
        });
    }, [query]);

    const groupedItems = useMemo(() => {
        return categoryOrder
            .map((category) => ({
                category,
                items: filteredItems.filter(
                    (item) => item.category === category
                ),
            }))
            .filter((group) => group.items.length > 0);
    }, [filteredItems]);

    useEffect(() => {
        const handleGlobalKeyDown = (event) => {
            const isShortcut =
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k";

            if (isShortcut) {
                event.preventDefault();
                setOpen(true);
            }
        };

        window.addEventListener("keydown", handleGlobalKeyDown);

        return () => {
            window.removeEventListener("keydown", handleGlobalKeyDown);
        };
    }, []);

    useEffect(() => {
        setActiveIndex(0);
    }, [query]);

    const handleClose = () => {
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
    };

    const handleNavigate = (item) => {
        if (!item) return;

        handleClose();
        router.push(item.href);
    };

    const handleKeyDown = (event) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();

            setActiveIndex((previous) =>
                filteredItems.length
                    ? (previous + 1) % filteredItems.length
                    : 0
            );
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();

            setActiveIndex((previous) =>
                filteredItems.length
                    ? (previous - 1 + filteredItems.length) %
                    filteredItems.length
                    : 0
            );
        }

        if (event.key === "Enter") {
            event.preventDefault();
            handleNavigate(filteredItems[activeIndex]);
        }

        if (event.key === "Escape") {
            handleClose();
        }
    };

    return (
        <>
            <Box
                onClick={() => setOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setOpen(true);
                    }
                }}
                aria-label="Open global search"
                sx={{
                    flex: 1,
                    maxWidth: 420,
                    minWidth: 0,
                    cursor: "pointer",
                }}
            >
                <TextField
                    fullWidth
                    size="small"
                    placeholder="Search or jump to..."
                    aria-label="Search pages"
                    slotProps={{
                        input: {
                            readOnly: true,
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
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 0.5,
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
                        pointerEvents: "none",
                        "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            bgcolor: "background.default",
                        },
                    }}
                />
            </Box>

            <Dialog
                open={open}
                onClose={handleClose}
                fullWidth
                maxWidth="sm"
                fullScreen={false}
                slotProps={{
                    paper: {
                        sx: {
                            mt: { xs: 0, sm: -8 },
                            width: "100%",
                            maxHeight: { xs: "85vh", sm: 560 },
                            borderRadius: { xs: 3, sm: 3 },
                            border: 1,
                            borderColor: "divider",
                            bgcolor: "background.paper",
                            backgroundImage: "none",
                        },
                    },
                }}
            >
                <DialogContent sx={{ p: 0 }}>
                    <Box sx={{ p: 2 }}>
                        <TextField
                            inputRef={inputRef}
                            autoFocus
                            fullWidth
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Search dashboards, apps, pages..."
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon color="action" />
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

                    <Box
                        sx={{
                            px: 2,
                            pb: 1,
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            fontWeight={700}
                        >
                            {query ? "SEARCH RESULTS" : "QUICK NAVIGATION"}
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                            {filteredItems.length} results
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            px: 1.5,
                            pb: 1.5,
                            maxHeight: 370,
                            overflowY: "auto",
                        }}
                    >
                        {filteredItems.length > 0 ? (
                            <List disablePadding>
                                {groupedItems.map((group) => (
                                    <Box key={group.category} sx={{ mb: 1 }}>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            fontWeight={700}
                                            sx={{
                                                display: "block",
                                                px: 1.5,
                                                py: 1,
                                            }}
                                        >
                                            {group.category}
                                        </Typography>

                                        {group.items.map((item) => {
                                            const itemIndex =
                                                filteredItems.indexOf(item);

                                            const isActive =
                                                activeIndex === itemIndex;

                                            return (
                                                <ListItemButton
                                                    key={item.href}
                                                    selected={isActive}
                                                    onClick={() =>
                                                        handleNavigate(item)
                                                    }
                                                    onMouseEnter={() =>
                                                        setActiveIndex(itemIndex)
                                                    }
                                                    sx={{
                                                        minHeight: 48,
                                                        borderRadius: 2,
                                                        mb: 0.5,
                                                        "&.Mui-selected": {
                                                            bgcolor: "action.selected",
                                                        },
                                                        "&.Mui-selected:hover": {
                                                            bgcolor: "action.selected",
                                                        },
                                                    }}
                                                >
                                                    <ListItemIcon
                                                        sx={{
                                                            minWidth: 38,
                                                            color: isActive
                                                                ? "primary.main"
                                                                : "text.secondary",
                                                        }}
                                                    >
                                                        {item.icon}
                                                    </ListItemIcon>

                                                    <ListItemText
                                                        primary={item.label}
                                                        slotProps={{
                                                            primary: {
                                                                fontSize: 13,
                                                                fontWeight: isActive
                                                                    ? 700
                                                                    : 500,
                                                            },
                                                        }}
                                                    />

                                                    {isActive && (
                                                        <Chip
                                                            label="Enter"
                                                            size="small"
                                                            variant="outlined"
                                                            sx={{
                                                                height: 22,
                                                                fontSize: 10,
                                                            }}
                                                        />
                                                    )}
                                                </ListItemButton>
                                            );
                                        })}
                                    </Box>
                                ))}
                            </List>
                        ) : (
                            <Box
                                sx={{
                                    py: 5,
                                    textAlign: "center",
                                }}
                            >
                                <SearchIcon
                                    sx={{
                                        fontSize: 34,
                                        color: "text.disabled",
                                        mb: 1,
                                    }}
                                />

                                <Typography
                                    variant="body2"
                                    fontWeight={600}
                                >
                                    No results found
                                </Typography>

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Try searching with another keyword.
                                </Typography>
                            </Box>
                        )}
                    </Box>

                    <Box
                        sx={{
                            px: 2,
                            py: 1.5,
                            borderTop: 1,
                            borderColor: "divider",
                            bgcolor: "background.default",
                        }}
                    >
                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{
                                alignItems: "center",
                                justifyContent: "center",
                                flexWrap: "wrap",
                                rowGap: 1,
                            }}
                        >
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                ↑ ↓ Navigate
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                ↵ Open
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Esc Close
                            </Typography>
                        </Stack>
                    </Box>
                </DialogContent>
            </Dialog>
        </>
    )
}
