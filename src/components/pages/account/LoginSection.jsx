'use client'

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Alert from "@mui/material/Alert";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import AuthVisualPanel from "./AuthVisualPanel";
import { createClient } from "@/lib/supabase/client";

const inputStyles = {
    "& .MuiOutlinedInput-root": {
        height: 50,
        borderRadius: "999px",
        color: "#f3f5f9",
        bgcolor: "transparent",
        "& fieldset": {
            borderColor: "#3a4354",
        },
        "&:hover fieldset": {
            borderColor: "#68758d",
        },
        "&.Mui-focused fieldset": {
            borderColor: "#4a78f0",
            borderWidth: 1,
            boxShadow: "0 0 0 3px rgba(74,120,240,.2)",
        },
    },
    "& .MuiInputBase-input": {
        px: 2.5,
        fontSize: 15,
    }
}

export default function LoginSection() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const supabase = createClient()
    const registeredEmail = searchParams.get("email") || ""
    const [showPassword, setShowPassword] = useState(false)
    const [rememberMe, setRememberMe] = useState(true)
    const [email, setEmail] = useState(registeredEmail)
    const [password, setPassword] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [errorMessage, setErrorMessage] = useState("")
    const registeredSuccessfully = searchParams.get("registered") === "1"

    useEffect(() => {
        if (registeredEmail) {
            setEmail(registeredEmail)
        }
    }, [registeredEmail])

    async function handleSubmit(event) {
        event.preventDefault()

        if (isSubmitting) return

        setIsSubmitting(true)
        setErrorMessage("")

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password,
            })

            if (error) {
                throw error
            }

            router.replace("/dashboard")
            router.refresh()
        } catch (error) {
            console.error("Login error:", error)

            if (
                error.message?.toLowerCase().includes("invalid login credentials")
            ) {
                setErrorMessage("Incorrect email or password.")
            } else if (
                error.message?.toLowerCase().includes("email not confirmed")
            ) {
                setErrorMessage(
                    "Please confirm your email before signing in."
                )
            } else {
                setErrorMessage(
                    error.message || "Unable to sign in. Please try again."
                )
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "46.6fr 53.4fr" },
                minHeight: "100vh",
                bgcolor: "#111827",
                color: "#f3f5f9",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    px: { xs: 3, sm: 5, md: 8, xl: 12 },
                    py: 6,
                }}
            >
                <Box sx={{ width: "100%", maxWidth: 500 }}>
                    <Typography
                        component="h1"
                        sx={{
                            fontSize: { xs: 32, sm: 38 },
                            lineHeight: 1.1,
                            fontWeight: 700,
                            letterSpacing: "-0.03em",
                        }}
                    >
                        Welcome back
                    </Typography>

                    <Typography sx={{ mt: 1.5, color: "#9aa4b5", fontSize: 17 }}>
                        Sign in to continue to your workspace.
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 5 }}>
                        {registeredSuccessfully && (
                            <Alert
                                severity="success"
                                sx={{
                                    mb: 3,
                                    borderRadius: 3,
                                }}
                            >
                                Your account has been created successfully.
                                You can now sign in.
                            </Alert>
                        )}

                        {errorMessage && (
                            <Alert
                                severity="error"
                                sx={{
                                    mb: 3,
                                    borderRadius: 3,
                                }}
                            >
                                {errorMessage}
                            </Alert>
                        )}

                        <Box sx={{ mb: 3 }}>
                            <Typography
                                component="label"
                                htmlFor="login-email"
                                sx={{
                                    display: "block",
                                    mb: 1.2,
                                    fontSize: 15,
                                    fontWeight: 500,
                                }}
                            >
                                Work email
                            </Typography>

                            <TextField
                                id="login-email"
                                type="email"
                                fullWidth
                                placeholder="you@company.com"
                                autoComplete="username"
                                value={email}
                                onChange={(event) => {
                                    setEmail(event.target.value);
                                    setErrorMessage("");
                                }}
                                required
                                sx={inputStyles}
                            />
                        </Box>

                        <Box>
                            <Typography
                                component="label"
                                htmlFor="login-password"
                                sx={{
                                    display: "block",
                                    mb: 1.2,
                                    fontSize: 15,
                                    fontWeight: 500,
                                }}
                            >
                                Password
                            </Typography>

                            <TextField
                                id="login-password"
                                type={showPassword ? "text" : "password"}
                                fullWidth
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(event) => {
                                    setPassword(event.target.value);
                                    setErrorMessage("");
                                }}
                                required
                                sx={inputStyles}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={() =>
                                                        setShowPassword((prev) => !prev)
                                                    }
                                                    edge="end"
                                                    aria-label={
                                                        showPassword
                                                            ? "Hide password"
                                                            : "Show password"
                                                    }
                                                    sx={{ color: "#9aa4b5", mr: 0.5 }}
                                                >
                                                    {showPassword ? (
                                                        <VisibilityOffOutlinedIcon />
                                                    ) : (
                                                        <VisibilityOutlinedIcon />
                                                    )}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                        </Box>

                        <Stack
                            sx={{
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "space-between",
                                mt: 2.5,
                                mb: 4,
                            }}
                        >
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={rememberMe}
                                        onChange={(event) =>
                                            setRememberMe(event.target.checked)
                                        }
                                        sx={{
                                            color: "#7d8798",
                                            "&.Mui-checked": { color: "#4a78f0" },
                                        }}
                                    />
                                }
                                label={
                                    <Typography
                                        sx={{ fontSize: 14, color: "#c5ccda" }}
                                    >
                                        Remember me
                                    </Typography>
                                }
                            />

                            <Typography
                                component={Link}
                                href="/pages/account/forgot-password"
                                sx={{
                                    color: "#7ea2ff",
                                    fontSize: 14,
                                    textDecoration: "none",
                                    "&:hover": { textDecoration: "underline" },
                                }}
                            >
                                Forgot password?
                            </Typography>
                        </Stack>

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={isSubmitting}
                            sx={{
                                height: 58,
                                borderRadius: "999px",
                                bgcolor: "#4a78f0",
                                color: "#fff",
                                fontSize: 18,
                                fontWeight: 600,
                                textTransform: "none",
                                boxShadow: "none",
                                "&:hover": {
                                    bgcolor: "#5b87f5",
                                    boxShadow: "none",
                                },
                                "&.Mui-disabled": {
                                    bgcolor: "#34466f",
                                    color: "#9aa4b5",
                                },
                            }}
                        >
                            {isSubmitting ? "Signing in..." : "Sign in"}
                        </Button>

                        <Typography
                            sx={{
                                mt: 3,
                                textAlign: "center",
                                color: "#9aa4b5",
                                fontSize: 15,
                            }}
                        >
                            Don&apos;t have an account?{" "}
                            <Box
                                component={Link}
                                href="/?mode=register"
                                sx={{
                                    color: "#7ea2ff",
                                    textDecoration: "none",
                                    "&:hover": { textDecoration: "underline" },
                                }}
                            >
                                Create one
                            </Box>
                        </Typography>
                    </Box>
                </Box>
            </Box>

            <AuthVisualPanel />
        </Box>
    )
}