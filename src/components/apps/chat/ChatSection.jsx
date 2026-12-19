'use client'

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import Badge from "@mui/material/Badge";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import AttachFileRoundedIcon from "@mui/icons-material/AttachFileRounded";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";

const initialConversations = [
    {
        id: 1,
        name: "Priya Raman",
        initials: "PR",
        color: "#7259D6",
        preview: "Perfect. Slides 4 to 9 are the important ones.",
        time: "9:42 AM",
        online: true,
        role: "Finance lead",
        messages: [
            {
                id: 1,
                sender: "them",
                text: "Morning! Did you get a chance to look at the board pack?",
                time: "9:40 AM",
            },
            {
                id: 2,
                sender: "me",
                text: "Not yet, I’ll go through it after standup.",
                time: "9:41 AM",
            },
            {
                id: 3,
                sender: "them",
                text: "Perfect. Slides 4 to 9 are the important ones.",
                time: "9:42 AM",
            },
        ],
    },
    {
        id: 2,
        name: "Lukas Brenner",
        initials: "LB",
        color: "#398A9C",
        preview: "Yes, 8% on 24 months is fine. Send me the draft before it goes out.",
        time: "8:15 AM",
        online: false,
        role: "Team member",
        messages: [
            {
                id: 1,
                sender: "them",
                text: "Yes, 8% on 24 months is fine. Send me the draft before it goes out.",
                time: "8:15 AM",
            },
        ],
    },
    {
        id: 3,
        name: "Grace Liu",
        initials: "GL",
        color: "#C17A52",
        preview: "Done, it’s in v3.",
        time: "Yesterday",
        online: false,
        role: "Team member",
        messages: [
            {
                id: 1,
                sender: "them",
                text: "Done, it’s in v3.",
                time: "Yesterday",
            },
        ],
    },
    {
        id: 4,
        name: "Arjun Mehta",
        initials: "AM",
        color: "#438B68",
        preview: "Certificate alerts are live. We’re covered for the next rotation.",
        time: "Nov 19",
        online: false,
        role: "Team member",
        messages: [
            {
                id: 1,
                sender: "them",
                text: "Certificate alerts are live. We’re covered for the next rotation.",
                time: "Nov 19",
            },
        ],
    },
    {
        id: 5,
        name: "Konstantinos Papadimitriou-Hargreaves",
        initials: "KP",
        color: "#9B6B9E",
        preview: "The churn model retrain finished. Accura",
        time: "Nov 18",
        online: false,
        role: "Team member",
        messages: [
            {
                id: 1,
                sender: "them",
                text: "The churn model retrain finished. Accura",
                time: "Nov 18",
            },
        ],
    },
]

function ChatAvatar({ conversation, size = 44 }) {
    return (
        <Avatar
            sx={{
                width: size,
                height: size,
                bgcolor: conversation.color,
                color: "#fff",
                fontSize: size * 0.32,
                fontWeight: 700,
                flexShrink: 0,
            }}
        >
            {conversation.initials}
        </Avatar>
    );
}

function ConversationList({conversations, selectedId, onSelect, search, onSearchChange,}) {
    const filteredConversations = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return conversations;

        return conversations.filter((conversation) =>
            `${conversation.name} ${conversation.preview}`
                .toLowerCase()
                .includes(query)
        );
    }, [conversations, search]);

    return (
        <Box
            sx={{
                width: "100%",
                minWidth: 0,
                height: "100%",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <Box sx={{ p: 2.5 }}>
                <Typography
                    sx={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: "text.primary",
                        mb: 2,
                        ".dark &": {
                            color: "#F8FAFC",
                        },
                    }}
                >
                    Messages
                </Typography>

                <TextField
                    fullWidth
                    size="small"
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search people"
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchRoundedIcon
                                        sx={{
                                            fontSize: 19,
                                            color: "text.secondary",
                                            ".dark &": {
                                                color: "#8993A5",
                                            },
                                        }}
                                    />
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            height: 42,
                            borderRadius: 2.5,
                            bgcolor: "background.default",
                            color: "text.primary",
                            fontSize: 12.5,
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
                                bgcolor: "#20242E",
                                color: "#F8FAFC",
                                "& fieldset": {
                                    borderColor: "#303644",
                                },
                                "&:hover fieldset": {
                                    borderColor: "#475166",
                                },
                                "&.Mui-focused fieldset": {
                                    borderColor: "#647CEB",
                                },
                            },
                        },
                        "& input::placeholder": {
                            color: "text.secondary",
                            opacity: 1,
                            ".dark &": {
                                color: "#8993A5",
                            },
                        },
                    }}
                />
            </Box>

            <Divider sx={{ borderColor: "divider" }} />

            <Box sx={{ flex: 1, overflowY: "auto", py: 1 }}>
                {filteredConversations.map((conversation) => {
                    const isSelected = selectedId === conversation.id;

                    return (
                        <Box
                            key={conversation.id}
                            onClick={() => onSelect(conversation.id)}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                                px: 2,
                                py: 2,
                                mx: 1,
                                borderRadius: 2.5,
                                cursor: "pointer",
                                bgcolor: isSelected
                                    ? "rgba(59,130,246,0.10)"
                                    : "transparent",
                                transition: "background-color 0.2s",
                                "&:hover": {
                                    bgcolor: isSelected
                                        ? "rgba(59,130,246,0.14)"
                                        : "action.hover",
                                },
                                ".dark &": {
                                    bgcolor: isSelected
                                        ? "#292F40"
                                        : "transparent",
                                    "&:hover": {
                                        bgcolor: isSelected
                                            ? "#292F40"
                                            : "#20242E",
                                    },
                                },
                            }}
                        >
                            <Badge
                                variant="dot"
                                invisible={!conversation.online}
                                overlap="circular"
                                anchorOrigin={{
                                    vertical: "bottom",
                                    horizontal: "right",
                                }}
                                sx={{
                                    "& .MuiBadge-badge": {
                                        bgcolor: "#36C98F",
                                        border: "2px solid",
                                        borderColor: "background.paper",
                                        width: 11,
                                        height: 11,
                                        borderRadius: "50%",
                                        ".dark &": {
                                            borderColor: "#171A22",
                                        },
                                    },
                                }}
                            >
                                <ChatAvatar
                                    conversation={conversation}
                                    size={43}
                                />
                            </Badge>

                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Stack
                                    direction="row"
                                    sx={{
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        gap: 1,
                                        mb: 0.5,
                                    }}
                                >
                                    <Typography
                                        noWrap
                                        sx={{
                                            color: isSelected
                                                ? "primary.main"
                                                : "text.primary",
                                            fontSize: 12.5,
                                            fontWeight: 700,
                                            minWidth: 0,
                                            ".dark &": {
                                                color: isSelected
                                                    ? "#FFFFFF"
                                                    : "#E1E5ED",
                                            },
                                        }}
                                    >
                                        {conversation.name}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "text.secondary",
                                            fontSize: 10.5,
                                            flexShrink: 0,
                                            ".dark &": {
                                                color: "#8993A5",
                                            },
                                        }}
                                    >
                                        {conversation.time}
                                    </Typography>
                                </Stack>

                                <Typography
                                    sx={{
                                        color: "text.secondary",
                                        fontSize: 11.5,
                                        lineHeight: 1.5,
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        ".dark &": {
                                            color: "#929BAB",
                                        },
                                    }}
                                >
                                    {conversation.preview}
                                </Typography>
                            </Box>
                        </Box>
                    );
                })}

                {filteredConversations.length === 0 && (
                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 12,
                            textAlign: "center",
                            px: 2,
                            py: 4,
                        }}
                    >
                        No conversations found.
                    </Typography>
                )}
            </Box>
        </Box>
    );
}

function ChatMessages({ conversation }) {
    return (
        <Box
            sx={{
                flex: 1,
                overflowY: "auto",
                px: { xs: 2, md: 3.5 },
                py: 3,
                display: "flex",
                flexDirection: "column",
                gap: 2.5,
            }}
        >
            {conversation.messages.map((message) => {
                const isMe = message.sender === "me";

                return (
                    <Box
                        key={message.id}
                        sx={{
                            display: "flex",
                            justifyContent: isMe ? "flex-end" : "flex-start",
                        }}
                    >
                        <Box
                            sx={{
                                maxWidth: { xs: "90%", sm: "75%" },
                                display: "flex",
                                flexDirection: "column",
                                alignItems: isMe ? "flex-end" : "flex-start",
                            }}
                        >
                            <Box
                                sx={{
                                    px: 2.2,
                                    py: 1.6,
                                    borderRadius: isMe
                                        ? "16px 16px 4px 16px"
                                        : "16px 16px 16px 4px",
                                    bgcolor: isMe
                                        ? "#5268D9"
                                        : "action.hover",
                                    color: isMe
                                        ? "#F8FAFC"
                                        : "text.primary",
                                    ".dark &": {
                                        bgcolor: isMe
                                            ? "#5268D9"
                                            : "#252B37",
                                        color: "#F8FAFC",
                                    },
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 13,
                                        lineHeight: 1.8,
                                        whiteSpace: "pre-wrap",
                                    }}
                                >
                                    {message.text}
                                </Typography>
                            </Box>

                            <Typography
                                sx={{
                                    mt: 0.7,
                                    px: 0.5,
                                    color: "text.secondary",
                                    fontSize: 10.5,
                                    ".dark &": {
                                        color: "#8993A5",
                                    },
                                }}
                            >
                                {message.time}
                            </Typography>
                        </Box>
                    </Box>
                );
            })}
        </Box>
    );
}

export default function ChatSection() {
    const [conversations, setConversations] = useState(initialConversations);
    const [selectedId, setSelectedId] = useState(1);
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");

    const selectedConversation = conversations.find(
        (conversation) => conversation.id === selectedId
    );

    const handleSendMessage = () => {
        const text = message.trim();

        if (!text || !selectedConversation) return;

        const newMessage = {
            id: Date.now(),
            sender: "me",
            text,
            time: new Date().toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
            }),
        };

        setConversations((prev) =>
            prev.map((conversation) =>
                conversation.id === selectedId
                    ? {
                        ...conversation,
                        messages: [...conversation.messages, newMessage],
                        preview: text,
                        time: "Now",
                    }
                    : conversation
            )
        );

        setMessage("");
    };

    return (
        <Box sx={{ width: "100%", pb: 3 }}>
            <Box sx={{ pt: 3 }}>
                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                    }}
                >
                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 13,
                            fontWeight: 500,
                        }}
                    >
                        Apps
                    </Typography>

                    <Typography
                        sx={{
                            color: "text.disabled",
                            fontSize: 13,
                        }}
                    >
                        /
                    </Typography>

                    <Typography
                        sx={{
                            color: "text.primary",
                            fontSize: 13,
                            fontWeight: 600,
                        }}
                    >
                        Chat
                    </Typography>
                </Stack>

                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: { xs: 30, md: 36 },
                        fontWeight: 750,
                        letterSpacing: "-1px",
                        mb: 0.5,
                    }}
                >
                    Chat
                </Typography>

                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 14,
                    }}
                >
                    Direct messages with your team
                </Typography>
            </Box>

            <Box
                sx={{
                    mt: "20px",
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "30% 70%",
                    },
                    minHeight: 680,
                    bgcolor: "background.paper",
                    color: "text.primary",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 3,
                    overflow: "hidden",
                    ".dark &": {
                        bgcolor: "#171A22",
                        color: "#F8FAFC",
                        borderColor: "#292E39",
                    },
                }}
            >
                <Box
                    sx={{
                        minWidth: 0,
                        borderRight: {
                            xs: "none",
                            md: "1px solid",
                        },
                        borderBottom: {
                            xs: "1px solid",
                            md: "none",
                        },
                        borderColor: "divider",
                        height: {
                            xs: 370,
                            md: 680,
                        },
                        ".dark &": {
                            borderColor: "#303541",
                        },
                    }}
                >
                    <ConversationList
                        conversations={conversations}
                        selectedId={selectedId}
                        onSelect={setSelectedId}
                        search={search}
                        onSearchChange={setSearch}
                    />
                </Box>

                <Box
                    sx={{
                        minWidth: 0,
                        minHeight: { xs: 520, md: 680 },
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    {selectedConversation && (
                        <>
                            <Box
                                sx={{
                                    px: { xs: 2, md: 3 },
                                    py: 2,
                                    borderBottom: "1px solid",
                                    borderColor: "divider",
                                    ".dark &": {
                                        borderColor: "#303541",
                                    },
                                }}
                            >
                                <Stack
                                    direction="row"
                                    sx={{
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        gap: 2,
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        sx={{
                                            alignItems: "center",
                                            gap: 1.5,
                                            minWidth: 0,
                                        }}
                                    >
                                        <ChatAvatar
                                            conversation={selectedConversation}
                                            size={46}
                                        />

                                        <Box sx={{ minWidth: 0 }}>
                                            <Typography
                                                sx={{
                                                    color: "text.primary",
                                                    fontSize: 15,
                                                    fontWeight: 700,
                                                    ".dark &": {
                                                        color: "#F8FAFC",
                                                    },
                                                }}
                                            >
                                                {selectedConversation.name}
                                            </Typography>

                                            <Stack
                                                direction="row"
                                                sx={{
                                                    alignItems: "center",
                                                    gap: 0.8,
                                                    mt: 0.3,
                                                }}
                                            >
                                                <Typography
                                                    sx={{
                                                        color: "text.secondary",
                                                        fontSize: 11.5,
                                                        ".dark &": {
                                                            color: "#A0A9B8",
                                                        },
                                                    }}
                                                >
                                                    {selectedConversation.role}
                                                </Typography>

                                                {selectedConversation.online && (
                                                    <>
                                                        <Box
                                                            sx={{
                                                                width: 5,
                                                                height: 5,
                                                                borderRadius: "50%",
                                                                bgcolor: "#36C98F",
                                                            }}
                                                        />

                                                        <Typography
                                                            sx={{
                                                                color: "#36C98F",
                                                                fontSize: 11,
                                                            }}
                                                        >
                                                            Online
                                                        </Typography>
                                                    </>
                                                )}
                                            </Stack>
                                        </Box>
                                    </Stack>

                                    <Stack
                                        direction="row"
                                        sx={{
                                            alignItems: "center",
                                            gap: 0.5,
                                        }}
                                    >
                                        <IconButton
                                            sx={{
                                                color: "text.secondary",
                                                "&:hover": {
                                                    bgcolor: "action.hover",
                                                },
                                                ".dark &": {
                                                    color: "#A0A9B8",
                                                },
                                            }}
                                            size="small"
                                        >
                                            <CallOutlinedIcon fontSize="small" />
                                        </IconButton>

                                        <IconButton
                                            sx={{
                                                color: "text.secondary",
                                                "&:hover": {
                                                    bgcolor: "action.hover",
                                                },
                                                ".dark &": {
                                                    color: "#A0A9B8",
                                                },
                                            }}
                                            size="small"
                                        >
                                            <VideocamOutlinedIcon fontSize="small" />
                                        </IconButton>

                                        <IconButton
                                            sx={{
                                                color: "text.secondary",
                                                "&:hover": {
                                                    bgcolor: "action.hover",
                                                },
                                                ".dark &": {
                                                    color: "#A0A9B8",
                                                },
                                            }}
                                            size="small"
                                        >
                                            <MoreHorizRoundedIcon />
                                        </IconButton>
                                    </Stack>
                                </Stack>
                            </Box>

                            <ChatMessages
                                conversation={selectedConversation}
                            />

                            <Box
                                sx={{
                                    px: { xs: 2, md: 3 },
                                    pb: 2.5,
                                    pt: 1.5,
                                }}
                            >
                                <Stack
                                    direction="row"
                                    sx={{
                                        alignItems: "center",
                                        gap: 1,
                                        bgcolor: "background.default",
                                        border: "1px solid",
                                        borderColor: "divider",
                                        borderRadius: 2.5,
                                        px: 1.5,
                                        py: 0.7,
                                        "&:focus-within": {
                                            borderColor: "primary.main",
                                        },
                                        ".dark &": {
                                            bgcolor: "#20242E",
                                            borderColor: "#343B49",
                                            "&:focus-within": {
                                                borderColor: "#647CEB",
                                            },
                                        },
                                    }}
                                >
                                    <IconButton
                                        size="small"
                                        sx={{
                                            color: "text.secondary",
                                            ".dark &": {
                                                color: "#8993A5",
                                            },
                                        }}
                                    >
                                        <AttachFileRoundedIcon fontSize="small" />
                                    </IconButton>

                                    <TextField
                                        fullWidth
                                        multiline
                                        maxRows={3}
                                        value={message}
                                        onChange={(event) =>
                                            setMessage(event.target.value)
                                        }
                                        onKeyDown={(event) => {
                                            if (
                                                event.key === "Enter" &&
                                                !event.shiftKey
                                            ) {
                                                event.preventDefault();
                                                handleSendMessage();
                                            }
                                        }}
                                        placeholder="Message"
                                        variant="standard"
                                        slotProps={{
                                            input: {
                                                disableUnderline: true,
                                            },
                                        }}
                                        sx={{
                                            "& .MuiInputBase-root": {
                                                color: "text.primary",
                                                fontSize: 13,
                                                py: 0.7,
                                                ".dark &": {
                                                    color: "#F8FAFC",
                                                },
                                            },
                                            "& input::placeholder": {
                                                color: "text.secondary",
                                                opacity: 1,
                                                ".dark &": {
                                                    color: "#8993A5",
                                                },
                                            },
                                            "& textarea::placeholder": {
                                                color: "text.secondary",
                                                opacity: 1,
                                                ".dark &": {
                                                    color: "#8993A5",
                                                },
                                            },
                                        }}
                                    />

                                    <IconButton
                                        onClick={handleSendMessage}
                                        disabled={!message.trim()}
                                        sx={{
                                            width: 38,
                                            height: 38,
                                            borderRadius: 2,
                                            bgcolor: "#5268D9",
                                            color: "#FFFFFF",
                                            "&:hover": {
                                                bgcolor: "#6379E8",
                                            },
                                            "&.Mui-disabled": {
                                                bgcolor: "action.disabledBackground",
                                                color: "action.disabled",
                                            },
                                            ".dark &": {
                                                "&.Mui-disabled": {
                                                    bgcolor: "#343B49",
                                                    color: "#737D8E",
                                                },
                                            },
                                        }}
                                    >
                                        <SendRoundedIcon fontSize="small" />
                                    </IconButton>
                                </Stack>

                                <Typography
                                    sx={{
                                        mt: 1,
                                        textAlign: "right",
                                        color: "text.secondary",
                                        fontSize: 10.5,
                                        ".dark &": {
                                            color: "#737D8E",
                                        },
                                    }}
                                >
                                    Press Enter to send · Shift + Enter for a new line
                                </Typography>
                            </Box>
                        </>
                    )}
                </Box>
            </Box>
        </Box>
    )
}
