'use client'

import { useMemo, useState } from "react";
import { Alert, Avatar, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, IconButton, InputAdornment, Snackbar, TextField, Typography, } from "@mui/material";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import DraftsOutlinedIcon from "@mui/icons-material/DraftsOutlined";
import ArchiveOutlinedIcon from "@mui/icons-material/ArchiveOutlined";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import ReplyOutlinedIcon from "@mui/icons-material/ReplyOutlined";
import ForwardToInboxOutlinedIcon from "@mui/icons-material/ForwardToInboxOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

const initialEmails = [
    {
        id: 1,
        sender: "Priya Raman",
        email: "priya.raman@example.com",
        time: "9:42 AM",
        date: "Today",
        subject: "Q4 board pack: revenue section ready for review",
        preview: "I have updated the MRR bridge and added the cohort chart you asked for…",
        body: [
            "Hi Amara,",
            "I have updated the MRR bridge and added the cohort retention chart you asked for. Net new MRR closed at $13,050 for November, slightly ahead of plan.",
            "Could you review slides 4 to 9 before Thursday? Finance needs the final numbers by Friday noon so they can lock the forecast.",
            "Thanks, Priya",
        ],
        initials: "PR",
        avatarColor: "#7657C8",
        unread: false,
        starred: true,
        folder: "Inbox",
    },
    {
        id: 2,
        sender: "Lukas Brenner",
        email: "lukas.brenner@haldensupply.com",
        time: "8:15 AM",
        date: "Today",
        subject: "Halden Supply wants to upgrade 40 seats",
        preview: "Good news from the call this morning. They are ready to move to Scale…",
        body: [
            "Hi Amara,",
            "Good news from the call this morning. Halden Supply is ready to move to the Scale plan and upgrade 40 seats.",
            "I'll prepare the updated proposal and share it with the team.",
            "Best, Lukas",
        ],
        initials: "LB",
        avatarColor: "#238B83",
        unread: true,
        starred: false,
        folder: "Inbox",
    },
    {
        id: 3,
        sender: "Grace Liu",
        email: "grace.liu@example.com",
        time: "Yesterday",
        date: "Yesterday",
        subject: "Design review notes: billing settings",
        preview: "Summary from today's review: we agreed to split payment methods into…",
        body: [
            "Hi Amara,",
            "Here is a summary from today's review. We agreed to split payment methods into separate sections and make the billing settings easier to navigate.",
            "I'll share the updated design shortly.",
            "Thanks, Grace",
        ],
        initials: "GL",
        avatarColor: "#B46A91",
        unread: false,
        starred: false,
        folder: "Inbox",
    },
    {
        id: 4,
        sender: "Arjun Mehta",
        email: "arjun.mehta@example.com",
        time: "Nov 19",
        date: "Nov 19",
        subject: "Incident report: SSO outage on Nov 18",
        preview: "Root cause was an expired signing certificate on the identity provider…",
        body: [
            "Hi team,",
            "The root cause of the SSO outage was an expired signing certificate on the identity provider.",
            "The certificate has been renewed and the service is operating normally.",
            "Regards, Arjun",
        ],
        initials: "AM",
        avatarColor: "#B77D3F",
        unread: false,
        starred: false,
        folder: "Inbox",
    },
    {
        id: 5,
        sender: "Yasmin Haddad",
        email: "yasmin.haddad@example.com",
        time: "Nov 18",
        date: "Nov 18",
        subject: "Customer success weekly: 3 accounts at risk",
        preview: "Saltmarsh Media, Larkspur Learning and Cobalt are the three accounts…",
        body: [
            "Hi Amara,",
            "Saltmarsh Media, Larkspur Learning and Cobalt are the three accounts currently at risk.",
            "The customer success team is preparing follow-up plans for each account.",
            "Best, Yasmin",
        ],
        initials: "YH",
        avatarColor: "#5476A9",
        unread: false,
        starred: false,
        folder: "Inbox",
    },
];

const folders = [
    { name: "Inbox", Icon: InboxOutlinedIcon },
    { name: "Starred", Icon: StarBorderRoundedIcon },
    { name: "Sent", Icon: SendOutlinedIcon },
    { name: "Drafts", Icon: DraftsOutlinedIcon },
    { name: "Archive", Icon: ArchiveOutlinedIcon },
];

const panelStyle = {
    bgcolor: "background.paper",
    color: "text.primary",
    minWidth: 0,
    minHeight: 650,
    ".dark &": {
        bgcolor: "#171A22",
        color: "#F8FAFC",
    },
};

const mutedText = "text.secondary";

const searchFieldSx = {
    "& .MuiOutlinedInput-root": {
        bgcolor: "action.hover",
        borderRadius: "10px",
        color: "text.primary",
        fontSize: 13,
        "& fieldset": {
            borderColor: "divider",
        },
        "&:hover fieldset": {
            borderColor: "text.disabled",
        },
        "&.Mui-focused fieldset": {
            borderColor: "primary.main",
        },
        ".dark &": {
            bgcolor: "#202530",
            color: "#F8FAFC",
            "& fieldset": {
                borderColor: "#303744",
            },
            "&:hover fieldset": {
                borderColor: "#475569",
            },
        },
    },
    "& input": {
        py: 1.2,
    },
    "& input::placeholder": {
        color: "text.secondary",
        opacity: 1,
    },
};

const composeFieldSx = {
    "& .MuiOutlinedInput-root": {
        color: "text.primary",
        "& fieldset": {
            borderColor: "divider",
        },
        "&:hover fieldset": {
            borderColor: "text.secondary",
        },
        "&.Mui-focused fieldset": {
            borderColor: "primary.main",
        },
    },
    "& .MuiInputLabel-root": {
        color: "text.secondary",
    },
    "& .MuiInputLabel-root.Mui-focused": {
        color: "primary.main",
    },
    "& input::placeholder, & textarea::placeholder": {
        color: "text.secondary",
        opacity: 1,
    },
};

export default function EmailSection() {
    const [emails, setEmails] = useState(initialEmails);
    const [activeFolder, setActiveFolder] = useState("Inbox");
    const [selectedEmailId, setSelectedEmailId] = useState(1);
    const [search, setSearch] = useState("");
    const [composeOpen, setComposeOpen] = useState(false);
    const [composeData, setComposeData] = useState({
        to: "",
        subject: "",
        message: "",
    });
    const [notice, setNotice] = useState("");

    const visibleEmails = useMemo(() => {
        let result = emails;

        if (activeFolder === "Starred") {
            result = result.filter((email) => email.starred);
        } else {
            result = result.filter((email) => email.folder === activeFolder);
        }

        const query = search.trim().toLowerCase();

        if (query) {
            result = result.filter((email) =>
                [
                    email.sender,
                    email.email,
                    email.subject,
                    email.preview,
                ].some((value) => value.toLowerCase().includes(query))
            );
        }

        return result;
    }, [emails, activeFolder, search]);

    const selectedEmail =
        visibleEmails.find((email) => email.id === selectedEmailId) ||
        visibleEmails[0] ||
        null;

    const unreadCount = emails.filter(
        (email) => email.folder === "Inbox" && email.unread
    ).length;

    const handleSelectEmail = (email) => {
        setSelectedEmailId(email.id);

        if (email.unread) {
            setEmails((current) =>
                current.map((item) =>
                    item.id === email.id ? { ...item, unread: false } : item
                )
            );
        }
    };

    const handleFolderChange = (folder) => {
        setActiveFolder(folder);
        setSearch("");

        const firstEmail =
            folder === "Starred"
                ? emails.find((email) => email.starred)
                : emails.find((email) => email.folder === folder);

        setSelectedEmailId(firstEmail?.id ?? null);
    };

    const handleToggleStar = (emailId) => {
        setEmails((current) =>
            current.map((email) =>
                email.id === emailId
                    ? { ...email, starred: !email.starred }
                    : email
            )
        );
    };

    const handleComposeChange = (field, value) => {
        setComposeData((current) => ({
            ...current,
            [field]: value,
        }));
    };

    const handleSend = () => {
        if (!composeData.to.trim() || !composeData.subject.trim()) {
            setNotice("Please enter a recipient and subject.");
            return;
        }

        setComposeOpen(false);
        setComposeData({ to: "", subject: "", message: "" });
        setNotice("Demo email sent successfully.");
    };

    const handleSaveDraft = () => {
        if (
            !composeData.to.trim() &&
            !composeData.subject.trim() &&
            !composeData.message.trim()
        ) {
            setNotice("There is nothing to save.");
            return;
        }

        setComposeOpen(false);
        setComposeData({ to: "", subject: "", message: "" });
        setNotice("Draft saved in this demo.");
    };

    return (
        <>
            <Box
                sx={{
                    pt: 3,
                    mb: 2.5,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    flexDirection: { xs: "column", sm: "row" },
                    gap: 2,
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            color: "text.primary",
                            fontSize: { xs: 30, md: 40 },
                            fontWeight: 700,
                            letterSpacing: "-1px",
                            lineHeight: 1.2,
                        }}
                    >
                        Email
                    </Typography>

                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: { xs: 14, md: 16 },
                            mt: 1,
                        }}
                    >
                        Team inbox for amara.okafor@example.com
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<EditOutlinedIcon />}
                    onClick={() => setComposeOpen(true)}
                    sx={{
                        bgcolor: "#3B82F6",
                        color: "#FFFFFF",
                        borderRadius: "11px",
                        px: 2.5,
                        py: 1.2,
                        fontWeight: 700,
                        fontSize: 14,
                        textTransform: "none",
                        boxShadow: "none",
                        "&:hover": {
                            bgcolor: "#2563EB",
                            boxShadow: "none",
                        },
                    }}
                >
                    Compose
                </Button>
            </Box>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "220px minmax(280px, 35%) minmax(0, 1fr)",
                        lg: "15% 35% 50%",
                    },
                    borderRadius: "22px",
                    overflow: "hidden",
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: "background.paper",
                    minHeight: 650,
                    mb: 3,
                    ".dark &": {
                        bgcolor: "#171A22",
                        borderColor: "#2B303B",
                    },
                }}
            >
                <Box
                    sx={{
                        ...panelStyle,
                        p: 2,
                        borderRight: {
                            md: "1px solid",
                        },
                        borderColor: {
                            md: "divider",
                        },
                        borderBottom: {
                            xs: "1px solid",
                            md: "none",
                        },
                        ".dark &": {
                            borderColor: "#2B303B",
                        },
                    }}
                >
                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: "1px",
                            px: 1,
                            mb: 2,
                        }}
                    >
                        MAILBOX
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "row", md: "column" },
                            gap: 0.7,
                            overflowX: { xs: "auto", md: "visible" },
                            pb: { xs: 0.5, md: 0 },
                        }}
                    >
                        {folders.map(({ name, Icon }) => {
                            const active = activeFolder === name;

                            return (
                                <Button
                                    key={name}
                                    onClick={() => handleFolderChange(name)}
                                    startIcon={<Icon sx={{ fontSize: "19px !important" }} />}
                                    endIcon={
                                        name === "Inbox" && unreadCount > 0 ? (
                                            <Box
                                                sx={{
                                                    width: 7,
                                                    height: 7,
                                                    borderRadius: "50%",
                                                    bgcolor: "#60A5FA",
                                                }}
                                            />
                                        ) : null
                                    }
                                    sx={{
                                        justifyContent: "flex-start",
                                        flexShrink: 0,
                                        minWidth: { xs: "auto", md: 0 },
                                        width: "100%",
                                        px: 1.3,
                                        py: 1.2,
                                        borderRadius: "10px",
                                        color: active ? "#2563EB" : "text.secondary",
                                        bgcolor: active
                                            ? "rgba(59, 130, 246, 0.12)"
                                            : "transparent",
                                        fontSize: 13,
                                        fontWeight: active ? 700 : 500,
                                        textTransform: "none",
                                        "& .MuiButton-startIcon": {
                                            mr: 1.2,
                                        },
                                        "&:hover": {
                                            bgcolor: active
                                                ? "rgba(59, 130, 246, 0.18)"
                                                : "action.hover",
                                        },
                                        ".dark &": {
                                            color: active ? "#93C5FD" : "#AAB3C2",
                                            "&:hover": {
                                                bgcolor: active
                                                    ? "rgba(59, 130, 246, 0.18)"
                                                    : "#222733",
                                            },
                                        },
                                    }}
                                >
                                    {name}
                                </Button>
                            );
                        })}
                    </Box>
                </Box>

                <Box
                    sx={{
                        ...panelStyle,
                        borderRight: { md: "1px solid" },
                        borderColor: { md: "divider" },
                        display: "flex",
                        flexDirection: "column",
                        ".dark &": {
                            borderColor: "#2B303B",
                        },
                    }}
                >
                    <Box sx={{ p: 2.5, pb: 2 }}>
                        <Typography
                            sx={{
                                fontSize: 20,
                                fontWeight: 700,
                                color: "text.primary",
                                mb: 2,
                            }}
                        >
                            {activeFolder}
                        </Typography>

                        <TextField
                            fullWidth
                            size="small"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search mail"
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchRoundedIcon
                                                sx={{ color: "text.secondary", fontSize: 20 }}
                                            />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            sx={searchFieldSx}
                        />
                    </Box>

                    <Divider sx={{ borderColor: "divider" }} />

                    <Box sx={{ flex: 1 }}>
                        {visibleEmails.length > 0 ? (
                            visibleEmails.map((email) => {
                                const active = selectedEmail?.id === email.id;

                                return (
                                    <Box
                                        key={email.id}
                                        onClick={() => handleSelectEmail(email)}
                                        sx={{
                                            px: 2.2,
                                            py: 2,
                                            cursor: "pointer",
                                            bgcolor: active
                                                ? "rgba(59, 130, 246, 0.10)"
                                                : "transparent",
                                            borderBottom: "1px solid",
                                            borderColor: "divider",
                                            borderLeft: active
                                                ? "3px solid #3B82F6"
                                                : "3px solid transparent",
                                            transition: "background 0.2s",
                                            "&:hover": {
                                                bgcolor: active
                                                    ? "rgba(59, 130, 246, 0.14)"
                                                    : "action.hover",
                                            },
                                            ".dark &": {
                                                borderColor: "#262C36",
                                                "&:hover": {
                                                    bgcolor: active
                                                        ? "rgba(59, 130, 246, 0.14)"
                                                        : "#202530",
                                                },
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "flex-start",
                                                gap: 1.3,
                                            }}
                                        >
                                            <Avatar
                                                sx={{
                                                    width: 37,
                                                    height: 37,
                                                    bgcolor: email.avatarColor,
                                                    fontSize: 12,
                                                    fontWeight: 700,
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {email.initials}
                                            </Avatar>

                                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        justifyContent: "space-between",
                                                        alignItems: "center",
                                                        gap: 1,
                                                        mb: 0.7,
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            color: email.unread
                                                                ? "text.primary"
                                                                : "text.secondary",
                                                            fontSize: 13,
                                                            fontWeight: email.unread ? 700 : 500,
                                                            overflow: "hidden",
                                                            textOverflow: "ellipsis",
                                                            whiteSpace: "nowrap",
                                                            ".dark &": {
                                                                color: email.unread ? "#FFFFFF" : "#D1D5DB",
                                                            },
                                                        }}
                                                    >
                                                        {email.sender}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            color: email.unread
                                                                ? "primary.main"
                                                                : "text.secondary",
                                                            fontSize: 10,
                                                            whiteSpace: "nowrap",
                                                            flexShrink: 0,
                                                            ".dark &": {
                                                                color: email.unread ? "#93C5FD" : "#8993A4",
                                                            },
                                                        }}
                                                    >
                                                        {email.time}
                                                    </Typography>
                                                </Box>

                                                <Typography
                                                    sx={{
                                                        color: email.unread
                                                            ? "text.primary"
                                                            : "text.secondary",
                                                        fontSize: 12,
                                                        fontWeight: email.unread ? 700 : 600,
                                                        lineHeight: 1.5,
                                                        mb: 0.6,
                                                        display: "-webkit-box",
                                                        WebkitLineClamp: 2,
                                                        WebkitBoxOrient: "vertical",
                                                        overflow: "hidden",
                                                        ".dark &": {
                                                            color: email.unread ? "#F8FAFC" : "#C5CBD5",
                                                        },
                                                    }}
                                                >
                                                    {email.subject}
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        color: "text.secondary",
                                                        fontSize: 11,
                                                        lineHeight: 1.6,
                                                        display: "-webkit-box",
                                                        WebkitLineClamp: 2,
                                                        WebkitBoxOrient: "vertical",
                                                        overflow: "hidden",
                                                    }}
                                                >
                                                    {email.preview}
                                                </Typography>
                                            </Box>

                                            <IconButton
                                                size="small"
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    handleToggleStar(email.id);
                                                }}
                                                sx={{
                                                    color: email.starred ? "#FBBF24" : "text.disabled",
                                                    p: 0.3,
                                                }}
                                            >
                                                {email.starred ? (
                                                    <StarRoundedIcon sx={{ fontSize: 17 }} />
                                                ) : (
                                                    <StarBorderRoundedIcon sx={{ fontSize: 17 }} />
                                                )}
                                            </IconButton>
                                        </Box>
                                    </Box>
                                );
                            })
                        ) : (
                            <Box
                                sx={{
                                    px: 2,
                                    py: 7,
                                    textAlign: "center",
                                }}
                            >
                                <EmailOutlinedIcon
                                    sx={{ fontSize: 35, color: "text.disabled", mb: 1 }}
                                />
                                <Typography
                                    sx={{
                                        color: "text.primary",
                                        fontWeight: 600,
                                        fontSize: 14,
                                    }}
                                >
                                    No emails found
                                </Typography>
                                <Typography
                                    sx={{
                                        color: "text.secondary",
                                        fontSize: 12,
                                        mt: 0.7,
                                    }}
                                >
                                    Try another folder or search term.
                                </Typography>
                            </Box>
                        )}
                    </Box>
                </Box>

                <Box
                    sx={{
                        ...panelStyle,
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    {selectedEmail ? (
                        <>
                            <Box
                                sx={{
                                    p: { xs: 2.5, md: 3.5 },
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: 1,
                                    borderBottom: "1px solid",
                                    borderColor: "divider",
                                    ".dark &": {
                                        borderColor: "#2B303B",
                                    },
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: "text.primary",
                                        fontSize: { xs: 17, md: 21 },
                                        fontWeight: 700,
                                        lineHeight: 1.5,
                                    }}
                                >
                                    {selectedEmail.subject}
                                </Typography>

                                <Box sx={{ display: "flex", flexShrink: 0 }}>
                                    <IconButton
                                        size="small"
                                        sx={{ color: "text.secondary" }}
                                        onClick={() => setNotice("Archive action is a demo.")}
                                    >
                                        <ArchiveOutlinedIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton
                                        size="small"
                                        sx={{ color: "text.secondary" }}
                                        onClick={() => setNotice("More actions are coming soon.")}
                                    >
                                        <MoreHorizRoundedIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            </Box>

                            <Box
                                sx={{
                                    p: { xs: 2.5, md: 3.5 },
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: 2,
                                    flexWrap: "wrap",
                                    borderBottom: "1px solid",
                                    borderColor: "divider",
                                    ".dark &": {
                                        borderColor: "#2B303B",
                                    },
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1.7,
                                        minWidth: 0,
                                    }}
                                >
                                    <Avatar
                                        sx={{
                                            width: 45,
                                            height: 45,
                                            bgcolor: selectedEmail.avatarColor,
                                            fontWeight: 700,
                                            fontSize: 14,
                                        }}
                                    >
                                        {selectedEmail.initials}
                                    </Avatar>

                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography
                                            sx={{
                                                color: "text.primary",
                                                fontSize: 14,
                                                fontWeight: 700,
                                            }}
                                        >
                                            {selectedEmail.sender}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                color: "text.secondary",
                                                fontSize: 12,
                                                mt: 0.4,
                                                overflowWrap: "anywhere",
                                            }}
                                        >
                                            {selectedEmail.email} · {selectedEmail.time}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box sx={{ display: "flex", gap: 0.5 }}>
                                    <IconButton
                                        size="small"
                                        sx={{ color: "text.secondary" }}
                                        onClick={() => setNotice("Reply action is a demo.")}
                                    >
                                        <ReplyOutlinedIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton
                                        size="small"
                                        sx={{ color: "text.secondary" }}
                                        onClick={() => setNotice("Forward action is a demo.")}
                                    >
                                        <ForwardToInboxOutlinedIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            </Box>

                            <Box
                                sx={{
                                    p: { xs: 2.5, md: 3.5 },
                                    flex: 1,
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 2.5,
                                        maxWidth: 720,
                                    }}
                                >
                                    {selectedEmail.body.map((paragraph, index) => (
                                        <Typography
                                            key={`${selectedEmail.id}-${index}`}
                                            sx={{
                                                color: "text.primary",
                                                fontSize: 14,
                                                lineHeight: 1.9,
                                                whiteSpace: "pre-line",
                                            }}
                                        >
                                            {paragraph}
                                        </Typography>
                                    ))}
                                </Box>

                                <Box
                                    sx={{
                                        display: "flex",
                                        gap: 1.5,
                                        mt: 5,
                                        flexWrap: "wrap",
                                    }}
                                >
                                    <Button
                                        variant="outlined"
                                        startIcon={<ReplyOutlinedIcon />}
                                        onClick={() => setNotice("Reply action is a demo.")}
                                        sx={{
                                            borderColor: "divider",
                                            color: "text.primary",
                                            borderRadius: "9px",
                                            px: 2,
                                            py: 1,
                                            textTransform: "none",
                                            "&:hover": {
                                                borderColor: "text.secondary",
                                                bgcolor: "action.hover",
                                            },
                                            ".dark &": {
                                                borderColor: "#394150",
                                                color: "#CBD5E1",
                                                "&:hover": {
                                                    borderColor: "#64748B",
                                                    bgcolor: "#222733",
                                                },
                                            },
                                        }}
                                    >
                                        Reply
                                    </Button>

                                    <Button
                                        variant="outlined"
                                        startIcon={<ForwardToInboxOutlinedIcon />}
                                        onClick={() => setNotice("Forward action is a demo.")}
                                        sx={{
                                            borderColor: "divider",
                                            color: "text.primary",
                                            borderRadius: "9px",
                                            px: 2,
                                            py: 1,
                                            textTransform: "none",
                                            "&:hover": {
                                                borderColor: "text.secondary",
                                                bgcolor: "action.hover",
                                            },
                                            ".dark &": {
                                                borderColor: "#394150",
                                                color: "#CBD5E1",
                                                "&:hover": {
                                                    borderColor: "#64748B",
                                                    bgcolor: "#222733",
                                                },
                                            },
                                        }}
                                    >
                                        Forward
                                    </Button>
                                </Box>
                            </Box>
                        </>
                    ) : (
                        <Box
                            sx={{
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                p: 3,
                                textAlign: "center",
                            }}
                        >
                            <EmailOutlinedIcon
                                sx={{ fontSize: 48, color: "text.disabled", mb: 2 }}
                            />
                            <Typography
                                sx={{
                                    color: "text.primary",
                                    fontSize: 17,
                                    fontWeight: 700,
                                }}
                            >
                                Select an email
                            </Typography>
                            <Typography
                                sx={{
                                    color: "text.secondary",
                                    fontSize: 13,
                                    mt: 1,
                                }}
                            >
                                Choose a message from your inbox to read it here.
                            </Typography>
                        </Box>
                    )}
                </Box>
            </Box>

            <Dialog
                open={composeOpen}
                onClose={() => setComposeOpen(false)}
                fullWidth
                maxWidth="sm"
                slotProps={{
                    paper: {
                        sx: {
                            bgcolor: "background.paper",
                            color: "text.primary",
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: "18px",
                            backgroundImage: "none",
                            ".dark &": {
                                bgcolor: "#171A22",
                                color: "#F8FAFC",
                                borderColor: "#303744",
                            },
                        },
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        fontSize: 20,
                        fontWeight: 700,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        ".dark &": {
                            borderColor: "#2B303B",
                        },
                    }}
                >
                    New message
                </DialogTitle>

                <DialogContent
                    sx={{
                        pt: "20px !important",
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                    }}
                >
                    <TextField
                        label="To"
                        placeholder="recipient@example.com"
                        value={composeData.to}
                        onChange={(event) =>
                            handleComposeChange("to", event.target.value)
                        }
                        fullWidth
                        size="small"
                        sx={composeFieldSx}
                    />

                    <TextField
                        label="Subject"
                        placeholder="Enter email subject"
                        value={composeData.subject}
                        onChange={(event) =>
                            handleComposeChange("subject", event.target.value)
                        }
                        fullWidth
                        size="small"
                        sx={composeFieldSx}
                    />

                    <TextField
                        placeholder="Write your message..."
                        value={composeData.message}
                        onChange={(event) =>
                            handleComposeChange("message", event.target.value)
                        }
                        fullWidth
                        multiline
                        minRows={7}
                        sx={composeFieldSx}
                    />
                </DialogContent>

                <DialogActions
                    sx={{
                        p: 2.5,
                        borderTop: "1px solid",
                        borderColor: "divider",
                        justifyContent: "space-between",
                        ".dark &": {
                            borderColor: "#2B303B",
                        },
                    }}
                >
                    <Button
                        onClick={handleSaveDraft}
                        startIcon={<DraftsOutlinedIcon />}
                        sx={{
                            color: "text.secondary",
                            textTransform: "none",
                        }}
                    >
                        Save draft
                    </Button>

                    <Box sx={{ display: "flex", gap: 1 }}>
                        <Button
                            onClick={() => setComposeOpen(false)}
                            sx={{
                                color: "text.secondary",
                                textTransform: "none",
                            }}
                        >
                            Cancel
                        </Button>

                        <Button
                            variant="contained"
                            onClick={handleSend}
                            startIcon={<SendOutlinedIcon />}
                            sx={{
                                bgcolor: "#3B82F6",
                                borderRadius: "9px",
                                px: 2,
                                textTransform: "none",
                                "&:hover": {
                                    bgcolor: "#2563EB",
                                },
                            }}
                        >
                            Send
                        </Button>
                    </Box>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={Boolean(notice)}
                autoHideDuration={3000}
                onClose={() => setNotice("")}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
            >
                <Alert
                    severity="info"
                    variant="filled"
                    onClose={() => setNotice("")}
                >
                    {notice}
                </Alert>
            </Snackbar>
        </>
    )
}
