'use client'

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, Avatar, Box, Button, Chip, CircularProgress, Divider, Paper, Snackbar, Stack, TextField, Typography, } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient()

const emptyProfile = {
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    role: "Administrator",
    bio: "",
    avatarUrl: "",
}

const getInitials = (firstName, lastName) => {
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase()
}

const formatMemberSince = (date) => {
    if (!date) return "—"

    return new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric",
    }).format(new Date(date))
}

const getAvatarPath = (avatarUrl, userId) => {
    if (!avatarUrl || !userId) return null

    try {
        const url = new URL(avatarUrl)
        const marker = "/storage/v1/object/public/avatars/"
        const index = url.pathname.indexOf(marker)

        if (index === -1) return null

        const path = decodeURIComponent(
            url.pathname.substring(index + marker.length)
        )

        if (!path.startsWith(`${userId}/`)) return null

        return path
    } catch {
        return null
    }
}

export default function ProfileSection() {

    const router = useRouter()
    const fileInputRef = useRef(null)
    const [userId, setUserId] = useState(null)
    const [memberSince, setMemberSince] = useState(null)
    const [profile, setProfile] = useState(emptyProfile)
    const [savedProfile, setSavedProfile] = useState(emptyProfile)
    const [isLoading, setIsLoading] = useState(true)
    const [isEditing, setIsEditing] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [isUploading, setIsUploading] = useState(false)
    const [isLoggingOut, setIsLoggingOut] = useState(false)
    const [pendingAvatar, setPendingAvatar] = useState(null)
    const [avatarPreview, setAvatarPreview] = useState(null)

    const [notification, setNotification] = useState({
        open: false,
        message: "",
        severity: "info",
    })

    const showNotification = (message, severity = "info") => {
        setNotification({
            open: true,
            message,
            severity,
        })
    }

    useEffect(() => {
        let isMounted = true

        const loadProfile = async () => {
            try {
                const {
                    data: { user },
                    error: authError,
                } = await supabase.auth.getUser();

                if (authError?.name === "AuthSessionMissingError" || !user) {
                    router.replace("/")
                    router.refresh()
                    return
                }

                if (authError) {
                    throw authError
                }

                const { data, error } = await supabase
                    .from("profiles")
                    .select(
                        "first_name, last_name, company_name, bio, avatar_url, created_at"
                    )
                    .eq("id", user.id)
                    .maybeSingle()

                if (error) {
                    console.error("Supabase profile query error:", {
                        message: error.message,
                        code: error.code,
                        details: error.details,
                        hint: error.hint,
                        status: error.status,
                    })

                    throw error
                }

                const metadata = user.user_metadata || {}

                const loadedProfile = {
                    firstName:
                        data?.first_name ||
                        metadata.first_name ||
                        "",
                    lastName:
                        data?.last_name ||
                        metadata.last_name ||
                        "",
                    email: user.email || "",
                    company:
                        data?.company_name ||
                        metadata.company_name ||
                        "",
                    role: "Administrator",
                    bio: data?.bio || "",
                    avatarUrl: data?.avatar_url || "",
                }

                if (!isMounted) return

                setUserId(user.id)
                setMemberSince(user.created_at || data?.created_at || null)
                setProfile(loadedProfile)
                setSavedProfile(loadedProfile)
            } catch (error) {
                console.error("Profile loading error:", {
                    name: error?.name,
                    message: error?.message,
                    code: error?.code,
                    details: error?.details,
                    hint: error?.hint,
                    status: error?.status,
                    error: JSON.stringify(
                        error,
                        Object.getOwnPropertyNames(error || {})
                    ),
                })

                if (isMounted) {
                    showNotification(
                        error?.message ||
                        "Unable to load your profile. Check the browser console.",
                        "error"
                    )
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        loadProfile()

        return () => {
            isMounted = false
        }
    }, [router])

    useEffect(() => {
        return () => {
            if (avatarPreview) {
                URL.revokeObjectURL(avatarPreview);
            }
        }
    }, [avatarPreview]);

    const handleChange = (event) => {
        const { name, value } = event.target

        setProfile((previous) => ({
            ...previous,
            [name]: value,
        }))
    }

    const handleSave = async (event) => {
        event.preventDefault()

        if (!userId || isSaving) return

        setIsSaving(true)

        try {
            const updatedProfile = {
                id: userId,
                first_name: profile.firstName.trim(),
                last_name: profile.lastName.trim(),
                company_name: profile.company.trim() || null,
                bio: profile.bio.trim() || null,
                avatar_url: profile.avatarUrl || null,
                updated_at: new Date().toISOString(),
            };

            const { error } = await supabase
                .from("profiles")
                .upsert(updatedProfile, {
                    onConflict: "id",
                })

            if (error) throw error

            const nextProfile = {
                ...profile,
                firstName: updatedProfile.first_name,
                lastName: updatedProfile.last_name,
                company: updatedProfile.company_name || "",
                bio: updatedProfile.bio || "",
            };

            setProfile(nextProfile)
            setSavedProfile(nextProfile)
            setIsEditing(false)

            showNotification(
                "Your profile has been updated successfully.",
                "success"
            )
        } catch (error) {
            console.error("Profile save error:", {
                name: error?.name,
                message: error?.message,
                code: error?.code,
                details: error?.details,
                hint: error?.hint,
                status: error?.status,
            })

            showNotification(
                error?.message || "Unable to save your profile.",
                "error"
            )
        } finally {
            setIsSaving(false);
        }
    }

    const handleCancel = () => {
        setProfile(savedProfile);
        setIsEditing(false);
    }

    const handleAvatarChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif",
        ];

        if (!allowedTypes.includes(file.type)) {
            showNotification(
                "Please select a JPG, PNG, WebP or GIF image.",
                "error"
            );
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showNotification(
                "Image size must be smaller than 5 MB.",
                "error"
            );
            event.target.value = "";
            return;
        }

        const previewUrl = URL.createObjectURL(file);

        setPendingAvatar(file);
        setAvatarPreview(previewUrl);

        showNotification(
            "Photo selected. Save it to upload to your account.",
            "success"
        );

        event.target.value = "";
    };

    const handleAvatarUpload = async () => {
        if (!pendingAvatar || !userId || isUploading) return;

        setIsUploading(true);

        let uploadedPath = null;

        try {
            const extension = pendingAvatar.name
                .split(".")
                .pop()
                .toLowerCase();

            const filePath = `${userId}/${crypto.randomUUID()}.${extension}`;

            const { error: uploadError } = await supabase.storage
                .from("avatars")
                .upload(filePath, pendingAvatar, {
                    cacheControl: "3600",
                    upsert: false,
                    contentType: pendingAvatar.type,
                });

            if (uploadError) throw uploadError;

            uploadedPath = filePath;

            const {
                data: { publicUrl },
            } = supabase.storage
                .from("avatars")
                .getPublicUrl(filePath);

            const { error: updateError } = await supabase
                .from("profiles")
                .upsert(
                    {
                        id: userId,
                        avatar_url: publicUrl,
                        updated_at: new Date().toISOString(),
                    },
                    {
                        onConflict: "id",
                    }
                );

            if (updateError) throw updateError;

            const previousAvatarPath = getAvatarPath(
                profile.avatarUrl,
                userId
            );

            setProfile((previous) => ({
                ...previous,
                avatarUrl: publicUrl,
            }));

            setSavedProfile((previous) => ({
                ...previous,
                avatarUrl: publicUrl,
            }));

            setPendingAvatar(null);
            setAvatarPreview(null);

            if (previousAvatarPath && previousAvatarPath !== uploadedPath) {
                const { error: removeError } = await supabase.storage
                    .from("avatars")
                    .remove([previousAvatarPath]);

                if (removeError) {
                    console.error(
                        "Previous avatar cleanup error:",
                        removeError
                    );
                }
            }

            showNotification(
                "Your profile photo has been uploaded successfully.",
                "success"
            );
        } catch (error) {
            console.error("Avatar upload error:", {
                name: error?.name,
                message: error?.message,
                code: error?.code,
                details: error?.details,
                hint: error?.hint,
                status: error?.status,
            });

            if (uploadedPath) {
                const { error: cleanupError } = await supabase.storage
                    .from("avatars")
                    .remove([uploadedPath]);

                if (cleanupError) {
                    console.error("Uploaded avatar cleanup error:", cleanupError);
                }
            }

            showNotification(
                error?.message || "Unable to upload your profile photo.",
                "error"
            );
        } finally {
            setIsUploading(false);
        }
    };

    const handleLogout = async () => {
        if (isLoggingOut) return;

        setIsLoggingOut(true);

        try {
            const { error } = await supabase.auth.signOut();

            if (error) throw error;

            router.replace("/");
            router.refresh();
        } catch (error) {
            console.error("Logout error:", error);

            showNotification(
                error?.message || "Unable to sign out. Please try again.",
                "error"
            );

            setIsLoggingOut(false);
        }
    };

    if (isLoading) {
        return (
            <Box
                sx={{
                    minHeight: "60vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Stack spacing={2} sx={{ alignItems: "center" }}>
                    <CircularProgress />
                    <Typography color="text.secondary">
                        Loading your profile...
                    </Typography>
                </Stack>
            </Box>
        );
    }

    return (
        <Box sx={{ pb: 5 }}>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                sx={{
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    gap: 2,
                    mb: 3,
                }}
            >
                <Box>
                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: "center", mb: 1 }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            Pages
                        </Typography>

                        <Typography variant="body2" color="text.disabled">
                            /
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Account
                        </Typography>

                        <Typography variant="body2" color="text.disabled">
                            /
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.primary"
                            fontWeight={600}
                        >
                            Profile
                        </Typography>
                    </Stack>

                    <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, mb: 0.75 }}
                    >
                        My Profile
                    </Typography>

                    <Typography color="text.secondary">
                        Manage your personal information and account settings.
                    </Typography>
                </Box>

                <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ flexWrap: "wrap", rowGap: 1 }}
                >
                    <Button
                        variant="outlined"
                        color="error"
                        startIcon={<LogoutOutlinedIcon />}
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        sx={{
                            borderRadius: 2,
                            px: 2,
                            py: 1.1,
                            textTransform: "none",
                            fontWeight: 600,
                        }}
                    >
                        {isLoggingOut ? "Signing out..." : "Logout"}
                    </Button>

                    <Button
                        variant="contained"
                        startIcon={
                            isEditing ? (
                                <SaveOutlinedIcon />
                            ) : (
                                <EditOutlinedIcon />
                            )
                        }
                        onClick={() => {
                            if (isEditing) {
                                handleCancel();
                            } else {
                                setIsEditing(true);
                            }
                        }}
                        disabled={isSaving}
                        sx={{
                            borderRadius: 2,
                            px: 2.5,
                            py: 1.1,
                            textTransform: "none",
                            fontWeight: 600,
                        }}
                    >
                        {isEditing ? "Cancel editing" : "Edit profile"}
                    </Button>
                </Stack>
            </Stack>

            <Paper
                variant="outlined"
                sx={{
                    p: { xs: 2.5, md: 3.5 },
                    borderRadius: 3,
                    mb: 3,
                }}
            >
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    sx={{
                        alignItems: { xs: "flex-start", sm: "center" },
                        gap: 2.5,
                    }}
                >
                    <Stack spacing={1.2} sx={{ alignItems: "center" }}>
                        <Avatar
                            src={avatarPreview || profile.avatarUrl || undefined}
                            sx={{
                                width: 88,
                                height: 88,
                                bgcolor: "primary.main",
                                fontSize: 30,
                                fontWeight: 700,
                            }}
                        >
                            {!avatarPreview && !profile.avatarUrl &&
                                getInitials(
                                    profile.firstName,
                                    profile.lastName
                                )}
                        </Avatar>

                        <Button
                            size="small"
                            variant="outlined"
                            startIcon={<PhotoCameraOutlinedIcon />}
                            onClick={() => fileInputRef.current?.click()}
                            sx={{
                                textTransform: "none",
                                borderRadius: 2,
                                whiteSpace: "nowrap",
                            }}
                        >
                            Change photo
                        </Button>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            hidden
                            onChange={handleAvatarChange}
                        />

                        {pendingAvatar && (
                            <Button
                                size="small"
                                variant="contained"
                                onClick={handleAvatarUpload}
                                disabled={isUploading}
                                startIcon={
                                    isUploading ? (
                                        <CircularProgress
                                            size={16}
                                            color="inherit"
                                        />
                                    ) : (
                                        <SaveOutlinedIcon />
                                    )
                                }
                                sx={{
                                    textTransform: "none",
                                    borderRadius: 2,
                                }}
                            >
                                {isUploading ? "Uploading..." : "Save photo"}
                            </Button>
                        )}
                    </Stack>

                    <Box sx={{ flex: 1 }}>
                        <Typography variant="h5" fontWeight={700}>
                            {profile.firstName} {profile.lastName}
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            {profile.email}
                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                                mt: 1.5,
                                flexWrap: "wrap",
                                rowGap: 1,
                            }}
                        >
                            <Chip
                                label={profile.role}
                                color="primary"
                                size="small"
                                variant="outlined"
                            />

                            <Chip
                                icon={<VerifiedOutlinedIcon />}
                                label="Active account"
                                color="success"
                                size="small"
                                variant="outlined"
                            />
                        </Stack>
                    </Box>

                    <Box
                        sx={{
                            minWidth: { sm: 150 },
                            alignSelf: { xs: "flex-start", sm: "center" },
                        }}
                    >
                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{ alignItems: "center" }}
                        >
                            <CalendarTodayOutlinedIcon
                                sx={{
                                    fontSize: 18,
                                    color: "text.secondary",
                                }}
                            />

                            <Typography variant="body2" color="text.secondary">
                                Member since
                            </Typography>
                        </Stack>

                        <Typography
                            fontWeight={600}
                            sx={{ mt: 0.75, ml: 3.5 }}
                        >
                            {formatMemberSince(memberSince)}
                        </Typography>
                    </Box>
                </Stack>
            </Paper>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        lg: "minmax(0, 1.7fr) minmax(280px, 1fr)",
                    },
                    gap: 3,
                    alignItems: "start",
                }}
            >
                <Paper
                    component="form"
                    onSubmit={handleSave}
                    variant="outlined"
                    sx={{
                        p: { xs: 2.5, md: 3 },
                        borderRadius: 3,
                    }}
                >
                    <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{ alignItems: "center", mb: 1 }}
                    >
                        <PersonOutlineOutlinedIcon color="primary" />

                        <Typography variant="h6" fontWeight={700}>
                            Personal Information
                        </Typography>
                    </Stack>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 3 }}
                    >
                        Update your personal details and profile information.
                    </Typography>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "1fr 1fr",
                            },
                            gap: 2.5,
                        }}
                    >
                        <TextField
                            label="First name"
                            name="firstName"
                            value={profile.firstName}
                            onChange={handleChange}
                            disabled={!isEditing || isSaving}
                            fullWidth
                            size="small"
                        />

                        <TextField
                            label="Last name"
                            name="lastName"
                            value={profile.lastName}
                            onChange={handleChange}
                            disabled={!isEditing || isSaving}
                            fullWidth
                            size="small"
                        />

                        <TextField
                            label="Email address"
                            name="email"
                            value={profile.email}
                            disabled
                            fullWidth
                            size="small"
                            helperText="Email changes are managed separately."
                        />

                        <TextField
                            label="Company name"
                            name="company"
                            value={profile.company}
                            onChange={handleChange}
                            disabled={!isEditing || isSaving}
                            fullWidth
                            size="small"
                        />
                    </Box>

                    <TextField
                        label="About me"
                        name="bio"
                        value={profile.bio}
                        onChange={handleChange}
                        disabled={!isEditing || isSaving}
                        fullWidth
                        multiline
                        minRows={3}
                        sx={{ mt: 2.5 }}
                    />

                    {isEditing && (
                        <Stack
                            direction="row"
                            spacing={1.5}
                            sx={{
                                justifyContent: "flex-end",
                                mt: 3,
                            }}
                        >
                            <Button
                                variant="outlined"
                                color="inherit"
                                onClick={handleCancel}
                                disabled={isSaving}
                                sx={{ textTransform: "none" }}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                variant="contained"
                                startIcon={
                                    isSaving ? (
                                        <CircularProgress
                                            size={16}
                                            color="inherit"
                                        />
                                    ) : (
                                        <SaveOutlinedIcon />
                                    )
                                }
                                disabled={isSaving}
                                sx={{ textTransform: "none" }}
                            >
                                {isSaving ? "Saving..." : "Save changes"}
                            </Button>
                        </Stack>
                    )}
                </Paper>

                <Stack spacing={3}>
                    <Paper
                        variant="outlined"
                        sx={{ p: 3, borderRadius: 3 }}
                    >
                        <Stack
                            direction="row"
                            spacing={1.5}
                            sx={{ alignItems: "center", mb: 2.5 }}
                        >
                            <BusinessOutlinedIcon color="primary" />

                            <Typography variant="h6" fontWeight={700}>
                                Account Information
                            </Typography>
                        </Stack>

                        <Stack spacing={2.5}>
                            <Box>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Account type
                                </Typography>

                                <Typography fontWeight={600} sx={{ mt: 0.5 }}>
                                    {profile.role}
                                </Typography>
                            </Box>

                            <Divider />

                            <Box>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Workspace
                                </Typography>

                                <Typography fontWeight={600} sx={{ mt: 0.5 }}>
                                    {profile.company || "Not specified"}
                                </Typography>
                            </Box>

                            <Divider />

                            <Box>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Account status
                                </Typography>

                                <Stack
                                    direction="row"
                                    spacing={1}
                                    sx={{ alignItems: "center", mt: 0.75 }}
                                >
                                    <Box
                                        sx={{
                                            width: 8,
                                            height: 8,
                                            borderRadius: "50%",
                                            bgcolor: "success.main",
                                        }}
                                    />

                                    <Typography
                                        color="success.main"
                                        fontWeight={600}
                                        variant="body2"
                                    >
                                        Active
                                    </Typography>
                                </Stack>
                            </Box>
                        </Stack>
                    </Paper>

                    <Paper
                        variant="outlined"
                        sx={{ p: 3, borderRadius: 3 }}
                    >
                        <Stack
                            direction="row"
                            spacing={1.5}
                            sx={{ alignItems: "center", mb: 2 }}
                        >
                            <SecurityOutlinedIcon color="primary" />

                            <Typography variant="h6" fontWeight={700}>
                                Security
                            </Typography>
                        </Stack>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 2.5 }}
                        >
                            Keep your account secure with a strong password.
                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1.5}
                            sx={{
                                alignItems: "center",
                                mb: 2.5,
                                p: 1.5,
                                borderRadius: 2,
                                bgcolor: "action.hover",
                            }}
                        >
                            <LockOutlinedIcon color="action" />

                            <Box sx={{ flex: 1 }}>
                                <Typography fontWeight={600} variant="body2">
                                    Password
                                </Typography>

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Managed securely by Supabase
                                </Typography>
                            </Box>
                        </Stack>

                        <Button
                            fullWidth
                            variant="outlined"
                            disabled
                            sx={{
                                textTransform: "none",
                                borderRadius: 2,
                            }}
                        >
                            Change password
                        </Button>
                    </Paper>
                </Stack>
            </Box>

            <Snackbar
                open={notification.open}
                autoHideDuration={3500}
                onClose={() =>
                    setNotification((previous) => ({
                        ...previous,
                        open: false,
                    }))
                }
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
            >
                <Alert
                    severity={notification.severity}
                    variant="filled"
                    onClose={() =>
                        setNotification((previous) => ({
                            ...previous,
                            open: false,
                        }))
                    }
                >
                    {notification.message}
                </Alert>
            </Snackbar>
        </Box>
    )
}