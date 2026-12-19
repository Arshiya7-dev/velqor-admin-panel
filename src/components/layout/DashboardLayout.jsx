'use client'

import { useState } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout({ children }) {
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    const handleOpenSidebar = () => {
        setMobileSidebarOpen(true);
    };

    const handleCloseSidebar = () => {
        setMobileSidebarOpen(false);
    };

    const handleDrawerClick = (event) => {
        if (event.target.closest("a")) {
            handleCloseSidebar();
        }
    };

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    md: "240px minmax(0, 1fr)",
                    lg: "280px minmax(0, 1fr)",
                },
                gridTemplateRows: "minmax(0, 1fr)",
                gap: { xs: 0, md: 3 },
                height: {
                    xs: "calc(100dvh - 16px)",
                    md: "calc(100dvh - 32px)",
                },
                minHeight: 0,
                p: { xs: 1, md: 2 },
                overflow: "hidden",
            }}
        >
            <Sidebar />

            <Drawer
                anchor="left"
                open={mobileSidebarOpen}
                onClose={handleCloseSidebar}
                slotProps={{
                    paper: {
                        sx: {
                            width: 280,
                            maxWidth: "85vw",
                            bgcolor: "background.paper",
                            border: 0,
                            boxSizing: "border-box",
                            overflow: "hidden",
                        },
                    },
                }}
            >
                <Box
                    onClick={handleDrawerClick}
                    sx={{
                        width: "100%",
                        height: "100%",
                        minHeight: 0,
                    }}
                >
                    <Sidebar mobile />
                </Box>
            </Drawer>

            <Box
                component="div"
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: 0,
                    minHeight: 0,
                    overflow: "hidden",
                }}
            >
                <Header onMenuClick={handleOpenSidebar} />

                <Box
                    component="main"
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        minHeight: 0,
                        overflowY: "auto",
                        overscrollBehaviorY: "contain",
                        py: { xs: 3, md: 4 },
                        px: { xs: 1, md: 3 },
                    }}
                >
                    {children}
                </Box>
            </Box>
        </Box>
    );
}
