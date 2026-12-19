'use client'

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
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
    },
};

export default function RegisterSection() {
    const router = useRouter();
    const supabase = createClient();

    const [showPassword, setShowPassword] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        password: "",
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (errorMessage) {
            setErrorMessage("");
        }
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (isSubmitting) return;

        if (form.password.length < 8) {
            setErrorMessage("Password must contain at least 8 characters.");
            return;
        }

        setIsSubmitting(true);
        setErrorMessage("");

        try {
            const { data, error } = await supabase.auth.signUp({
                email: form.email.trim(),
                password: form.password,
                options: {
                    data: {
                        first_name: form.firstName.trim(),
                        last_name: form.lastName.trim(),
                        company_name: form.company.trim() || null,
                    },
                },
            });

            if (error) {
                throw error;
            }

            if (data.session) {
                const { error: signOutError } =
                    await supabase.auth.signOut();

                if (signOutError) {
                    throw signOutError;
                }
            }

            const registeredEmail = encodeURIComponent(
                form.email.trim()
            );

            router.replace(`/?registered=1&email=${registeredEmail}`);
        } catch (error) {
            console.error("Registration error:", error);

            if (error.message?.toLowerCase().includes("already registered")) {
                setErrorMessage(
                    "An account with this email already exists. Please sign in."
                );
            } else {
                setErrorMessage(
                    error.message || "Something went wrong. Please try again."
                );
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
                        Create your workspace
                    </Typography>

                    <Typography sx={{ mt: 1.5, color: "#9aa4b5", fontSize: 17 }}>
                        Free for 14 days. No card needed.
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 5 }}>
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "1fr 1fr",
                                },
                                gap: { xs: 0, sm: 2.5 },
                            }}
                        >
                            <Box sx={{ mb: 3 }}>
                                <Typography
                                    component="label"
                                    htmlFor="register-first-name"
                                    sx={{
                                        display: "block",
                                        mb: 1.2,
                                        fontSize: 15,
                                        fontWeight: 500,
                                    }}
                                >
                                    First name
                                </Typography>

                                <TextField
                                    id="register-first-name"
                                    name="firstName"
                                    fullWidth
                                    placeholder="First name"
                                    autoComplete="given-name"
                                    value={form.firstName}
                                    onChange={handleChange}
                                    required
                                    sx={inputStyles}
                                />
                            </Box>

                            <Box sx={{ mb: 3 }}>
                                <Typography
                                    component="label"
                                    htmlFor="register-last-name"
                                    sx={{
                                        display: "block",
                                        mb: 1.2,
                                        fontSize: 15,
                                        fontWeight: 500,
                                    }}
                                >
                                    Last name
                                </Typography>

                                <TextField
                                    id="register-last-name"
                                    name="lastName"
                                    fullWidth
                                    placeholder="Last name"
                                    autoComplete="family-name"
                                    value={form.lastName}
                                    onChange={handleChange}
                                    required
                                    sx={inputStyles}
                                />
                            </Box>
                        </Box>

                        <Box sx={{ mb: 3 }}>
                            <Typography
                                component="label"
                                htmlFor="register-email"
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
                                id="register-email"
                                name="email"
                                type="email"
                                fullWidth
                                placeholder="you@company.com"
                                autoComplete="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                sx={inputStyles}
                            />
                        </Box>

                        <Box sx={{ mb: 3 }}>
                            <Typography
                                component="label"
                                htmlFor="register-company"
                                sx={{
                                    display: "block",
                                    mb: 1.2,
                                    fontSize: 15,
                                    fontWeight: 500,
                                }}
                            >
                                Company name
                            </Typography>

                            <TextField
                                id="register-company"
                                name="company"
                                fullWidth
                                placeholder="Your company"
                                autoComplete="organization"
                                value={form.company}
                                onChange={handleChange}
                                sx={inputStyles}
                            />
                        </Box>

                        <Box>
                            <Typography
                                component="label"
                                htmlFor="register-password"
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
                                id="register-password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                fullWidth
                                placeholder="Create a password"
                                autoComplete="new-password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                slotProps={{
                                    htmlInput: {
                                        minLength: 8,
                                    },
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
                                                    sx={{
                                                        color: "#9aa4b5",
                                                        mr: 0.5,
                                                    }}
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
                                sx={inputStyles}
                            />

                            <Typography
                                sx={{
                                    mt: 1,
                                    color: "#9aa4b5",
                                    fontSize: 13.5,
                                }}
                            >
                                At least 8 characters.
                            </Typography>
                        </Box>

                        <FormControlLabel
                            sx={{
                                mt: 3.5,
                                mb: 2.5,
                                alignItems: "center",
                                "& .MuiFormControlLabel-label": {
                                    fontSize: 14,
                                    color: "#c5ccda",
                                },
                            }}
                            control={
                                <Checkbox
                                    checked={acceptedTerms}
                                    onChange={(event) =>
                                        setAcceptedTerms(event.target.checked)
                                    }
                                    sx={{
                                        color: "#7d8798",
                                        "&.Mui-checked": {
                                            color: "#4a78f0",
                                        },
                                    }}
                                />
                            }
                            label={
                                <Box component="span">
                                    I agree to the{" "}
                                    <Box
                                        component={Link}
                                        href="/terms"
                                        sx={{
                                            color: "#7ea2ff",
                                            textDecoration: "none",
                                        }}
                                    >
                                        terms of service
                                    </Box>{" "}
                                    and{" "}
                                    <Box
                                        component={Link}
                                        href="/privacy"
                                        sx={{
                                            color: "#7ea2ff",
                                            textDecoration: "none",
                                        }}
                                    >
                                        privacy policy
                                    </Box>
                                </Box>
                            }
                        />

                        {errorMessage && (
                            <Alert
                                severity="error"
                                sx={{
                                    mb: 2.5,
                                    borderRadius: 3,
                                }}
                            >
                                {errorMessage}
                            </Alert>
                        )}

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={!acceptedTerms || isSubmitting}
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
                            {isSubmitting ? "Creating account..." : "Create workspace"}
                        </Button>

                        <Typography
                            sx={{
                                mt: 3,
                                textAlign: "center",
                                color: "#9aa4b5",
                                fontSize: 15,
                            }}
                        >
                            Already have an account?{" "}
                            <Box
                                component={Link}
                                href="/"
                                sx={{
                                    color: "#7ea2ff",
                                    textDecoration: "none",
                                    "&:hover": {
                                        textDecoration: "underline",
                                    },
                                }}
                            >
                                Sign in
                            </Box>
                        </Typography>
                    </Box>
                </Box>
            </Box>

            <AuthVisualPanel />
        </Box>
    )
}