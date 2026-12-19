'use client'

import React from 'react'
import IconButton from "@mui/material/IconButton";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { useColorScheme } from "@mui/material/styles";

export default function ThemeToggle() {

    const { mode, setMode } = useColorScheme()
    const isDark = mode === 'dark'

    const handleToggle = () => {
        setMode(isDark ? 'light' : 'dark')
    }

    return (
        <IconButton
            onClick={handleToggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
        >
            {isDark ? (
                <LightModeOutlinedIcon />
            ) : (
                <DarkModeOutlinedIcon />
            )}
        </IconButton>
    )
}
