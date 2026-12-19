'use client'

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Divider from "@mui/material/Divider";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import TodayOutlinedIcon from "@mui/icons-material/TodayOutlined";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const initialEvents = [
    { id: 1, date: "2026-11-02", time: "10:00", title: "Monthly business review", color: "#647CEB" },
    { id: 2, date: "2026-11-05", time: "17:00", title: "Payroll cut-off", color: "#D69B48" },
    { id: 3, date: "2026-11-09", time: "14:00", title: "Design review: billing", color: "#A47AE8" },
    { id: 4, date: "2026-11-12", time: "11:30", title: "Halden Supply renewal call", color: "#42A88B" },
    { id: 5, date: "2026-11-16", time: "09:30", title: "Sprint 42 planning", color: "#647CEB" },
    { id: 6, date: "2026-11-18", time: "15:00", title: "SSO incident review", color: "#D66F75" },
    { id: 7, date: "2026-11-21", time: "13:00", title: "Board pack review", color: "#647CEB" },
    { id: 8, date: "2026-11-21", time: "12:00", title: "Team lunch", color: "#42A88B" },
    { id: 9, date: "2026-11-24", time: "10:00", title: "Quarterly security audit", color: "#D69B48" },
    { id: 10, date: "2026-11-26", time: "16:00", title: "Arclight Robotics renewal", color: "#42A88B" },
    { id: 11, date: "2026-11-27", time: "15:30", title: "Sprint 42 demo", color: "#A47AE8" },
    { id: 12, date: "2026-11-30", time: "18:00", title: "Month-end close", color: "#D69B48" },
    { id: 13, date: "2026-12-02", time: "11:00", title: "Quillstone Labs renewal", color: "#42A88B" },
];

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const eventColors = [
    "#647CEB",
    "#42A88B",
    "#D69B48",
    "#A47AE8",
    "#D66F75",
];

const cardSx = {
    bgcolor: "background.paper",
    color: "text.primary",
    border: "1px solid",
    borderColor: "divider",
    borderRadius: 3,
    overflow: "hidden",
    ".dark &": {
        bgcolor: "#171A22",
        borderColor: "#292E39",
    },
};

const mutedTextSx = {
    color: "text.secondary",
};

const outlinedControlSx = {
    color: "text.secondary",
    border: "1px solid",
    borderColor: "divider",
    borderRadius: 2,
    "&:hover": {
        bgcolor: "action.hover",
        borderColor: "text.disabled",
    },
    ".dark &": {
        color: "#AAB3C2",
        borderColor: "#343B49",
        "&:hover": {
            bgcolor: "#252B37",
            borderColor: "#475166",
        },
    },
};

const dialogFieldSx = {
    "& .MuiInputLabel-root": {
        color: "text.secondary",
    },
    "& .MuiOutlinedInput-root": {
        color: "text.primary",
        bgcolor: "background.default",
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
                borderColor: "#343B49",
            },
            "&:hover fieldset": {
                borderColor: "#475166",
            },
        },
    },
    "& .MuiInputBase-input": {
        color: "text.primary",
        ".dark &": {
            color: "#F8FAFC",
        },
    },
};

function formatDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getCalendarDays(month) {
    const firstDay = new Date(
        month.getFullYear(),
        month.getMonth(),
        1
    );

    const mondayOffset = (firstDay.getDay() + 6) % 7;

    const startDate = new Date(
        month.getFullYear(),
        month.getMonth(),
        1 - mondayOffset
    );

    return Array.from({ length: 42 }, (_, index) => {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + index);
        return date;
    });
}

function formatMonth(date) {
    return date.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });
}

function CalendarEvent({ event }) {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 0.8,
                p: 0.9,
                borderRadius: 1.5,
                bgcolor: `${event.color}20`,
                borderLeft: `3px solid ${event.color}`,
                minWidth: 0,
            }}
        >
            <Box sx={{ minWidth: 0 }}>
                <Typography
                    sx={{
                        color: event.color,
                        fontSize: 10.5,
                        fontWeight: 800,
                        lineHeight: 1.4,
                        mb: 0.35,
                    }}
                >
                    {event.time}
                </Typography>

                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 10.5,
                        fontWeight: 600,
                        lineHeight: 1.45,
                        overflowWrap: "anywhere",
                        ".dark &": {
                            color: "#E5E9F1",
                        },
                    }}
                >
                    {event.title}
                </Typography>
            </Box>
        </Box>
    );
}

function NewEventDialog({ open, onClose, onSave, selectedDate, }) {
    const [title, setTitle] = useState("");
    const [date, setDate] = useState(selectedDate);
    const [time, setTime] = useState("10:00");

    const handleClose = () => {
        setTitle("");
        setDate(selectedDate);
        setTime("10:00");
        onClose();
    };

    const handleSave = () => {
        if (!title.trim() || !date || !time) return;

        onSave({
            id: Date.now(),
            title: title.trim(),
            date,
            time,
            color: eventColors[Math.floor(Math.random() * eventColors.length)],
        });

        setTitle("");
        setDate(selectedDate);
        setTime("10:00");
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="xs"
            slotProps={{
                paper: {
                    sx: {
                        bgcolor: "background.paper",
                        color: "text.primary",
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 3,
                        ".dark &": {
                            bgcolor: "#20242E",
                            color: "#F8FAFC",
                            borderColor: "#343B49",
                        },
                    },
                },
            }}
        >
            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 18,
                    fontWeight: 700,
                }}
            >
                Create new event

                <IconButton
                    onClick={handleClose}
                    sx={{
                        color: "text.secondary",
                        ".dark &": {
                            color: "#A0A9B8",
                        },
                    }}
                >
                    <CloseRoundedIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent>
                <Stack spacing={2.2} sx={{ pt: 1 }}>
                    <TextField
                        fullWidth
                        label="Event title"
                        placeholder="Enter event title"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        sx={dialogFieldSx}
                    />

                    <TextField
                        fullWidth
                        label="Date"
                        type="date"
                        value={date}
                        onChange={(event) => setDate(event.target.value)}
                        slotProps={{
                            inputLabel: {
                                shrink: true,
                            },
                        }}
                        sx={dialogFieldSx}
                    />

                    <TextField
                        fullWidth
                        label="Time"
                        type="time"
                        value={time}
                        onChange={(event) => setTime(event.target.value)}
                        slotProps={{
                            inputLabel: {
                                shrink: true,
                            },
                        }}
                        sx={dialogFieldSx}
                    />
                </Stack>
            </DialogContent>

            <DialogActions
                sx={{
                    px: 3,
                    pb: 2.5,
                    gap: 1,
                    borderTop: "1px solid",
                    borderColor: "divider",
                    ".dark &": {
                        borderColor: "#343B49",
                    },
                }}
            >
                <Button
                    onClick={handleClose}
                    sx={{
                        color: "text.secondary",
                        ".dark &": {
                            color: "#A0A9B8",
                        },
                    }}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSave}
                    disabled={!title.trim() || !date || !time}
                    sx={{
                        px: 2.5,
                        borderRadius: 2,
                        bgcolor: "#5268D9",
                        "&:hover": {
                            bgcolor: "#6379E8",
                        },
                    }}
                >
                    Create event
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default function CalendarSection() {
    const [currentMonth, setCurrentMonth] = useState(
        new Date(2026, 10, 1)
    );

    const [events, setEvents] = useState(initialEvents);
    const [selectedDate, setSelectedDate] = useState("2026-11-02");
    const [dialogOpen, setDialogOpen] = useState(false);

    const calendarDays = useMemo(
        () => getCalendarDays(currentMonth),
        [currentMonth]
    );

    const eventsByDate = useMemo(() => {
        return events.reduce((groups, event) => {
            if (!groups[event.date]) {
                groups[event.date] = [];
            }

            groups[event.date].push(event);

            return groups;
        }, {});
    }, [events]);

    const changeMonth = (amount) => {
        setCurrentMonth((prev) => {
            return new Date(
                prev.getFullYear(),
                prev.getMonth() + amount,
                1
            );
        });
    };

    const goToToday = () => {
        const today = new Date();

        setCurrentMonth(
            new Date(today.getFullYear(), today.getMonth(), 1)
        );

        setSelectedDate(formatDateKey(today));
    };

    const handleAddEvent = (newEvent) => {
        setEvents((prev) => [...prev, newEvent]);
        setSelectedDate(newEvent.date);
    };

    const openNewEventDialog = () => {
        setDialogOpen(true);
    };

    return (
        <Box sx={{ width: "100%", pb: 3 }}>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                sx={{
                    pt: 3,
                    alignItems: { xs: "flex-start", sm: "center" },
                    justifyContent: "space-between",
                    gap: 2,
                }}
            >
                <Box>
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
                            Calendar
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
                        Calendar
                    </Typography>

                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 14,
                        }}
                    >
                        Company calendar · renewals, payroll and team events
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddRoundedIcon />}
                    onClick={openNewEventDialog}
                    sx={{
                        minHeight: 44,
                        px: 2.5,
                        borderRadius: 2,
                        fontSize: 13,
                        fontWeight: 700,
                        bgcolor: "#5268D9",
                        color: "#FFFFFF",
                        textTransform: "none",
                        whiteSpace: "nowrap",
                        "&:hover": {
                            bgcolor: "#6379E8",
                        },
                    }}
                >
                    New event
                </Button>
            </Stack>

            <Box
                sx={{
                    ...cardSx,
                    mt: "20px",
                }}
            >
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    sx={{
                        px: { xs: 2, md: 3 },
                        py: 2.5,
                        alignItems: { xs: "flex-start", sm: "center" },
                        justifyContent: "space-between",
                        gap: 2,
                    }}
                >
                    <Typography
                        sx={{
                            color: "text.primary",
                            fontSize: 21,
                            fontWeight: 750,
                            letterSpacing: "-0.4px",
                        }}
                    >
                        {formatMonth(currentMonth)}
                    </Typography>

                    <Stack
                        direction="row"
                        sx={{
                            alignItems: "center",
                            gap: 1,
                        }}
                    >
                        <Button
                            onClick={goToToday}
                            startIcon={<TodayOutlinedIcon />}
                            sx={{
                                ...outlinedControlSx,
                                fontSize: 12,
                                textTransform: "none",
                                px: 1.5,
                                minHeight: 36,
                            }}
                        >
                            Today
                        </Button>

                        <IconButton
                            onClick={() => changeMonth(-1)}
                            sx={{
                                ...outlinedControlSx,
                                width: 36,
                                height: 36,
                            }}
                        >
                            <ChevronLeftRoundedIcon />
                        </IconButton>

                        <IconButton
                            onClick={() => changeMonth(1)}
                            sx={{
                                ...outlinedControlSx,
                                width: 36,
                                height: 36,
                            }}
                        >
                            <ChevronRightRoundedIcon />
                        </IconButton>
                    </Stack>
                </Stack>

                <Divider sx={{ borderColor: "divider" }} />

                <Box sx={{ overflowX: "auto" }}>
                    <Box
                        sx={{
                            minWidth: { xs: 760, md: 0 },
                            display: "grid",
                            gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
                        }}
                    >
                        {weekdays.map((day) => (
                            <Box
                                key={day}
                                sx={{
                                    minHeight: 45,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    bgcolor: "action.hover",
                                    borderBottom: "1px solid",
                                    borderRight: "1px solid",
                                    borderColor: "divider",
                                    ".dark &": {
                                        bgcolor: "#1D222C",
                                        borderColor: "#303541",
                                    },
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: "text.secondary",
                                        fontSize: 11.5,
                                        fontWeight: 750,
                                        letterSpacing: 0.5,
                                        textTransform: "uppercase",
                                        ".dark &": {
                                            color: "#A0A9B8",
                                        },
                                    }}
                                >
                                    {day}
                                </Typography>
                            </Box>
                        ))}

                        {calendarDays.map((date) => {
                            const dateKey = formatDateKey(date);
                            const isCurrentMonth =
                                date.getMonth() === currentMonth.getMonth();

                            const isSelected = selectedDate === dateKey;
                            const dayEvents = eventsByDate[dateKey] || [];

                            return (
                                <Box
                                    key={dateKey}
                                    onClick={() => setSelectedDate(dateKey)}
                                    sx={{
                                        minHeight: { xs: 120, md: 145 },
                                        p: { xs: 1, md: 1.4 },
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 1,
                                        borderRight: "1px solid",
                                        borderBottom: "1px solid",
                                        borderColor: "divider",
                                        bgcolor: isSelected
                                            ? "rgba(59,130,246,0.09)"
                                            : "transparent",
                                        cursor: "pointer",
                                        transition: "background-color 0.15s",
                                        "&:hover": {
                                            bgcolor: isSelected
                                                ? "rgba(59,130,246,0.13)"
                                                : "action.hover",
                                        },
                                        ".dark &": {
                                            borderColor: "#303541",
                                            bgcolor: isSelected
                                                ? "#20283A"
                                                : "transparent",
                                            "&:hover": {
                                                bgcolor: isSelected
                                                    ? "#20283A"
                                                    : "#1E232D",
                                            },
                                        },
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        sx={{
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 29,
                                                height: 29,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                borderRadius: "50%",
                                                bgcolor: isSelected
                                                    ? "#5268D9"
                                                    : "transparent",
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    color: isSelected
                                                        ? "#FFFFFF"
                                                        : isCurrentMonth
                                                            ? "text.primary"
                                                            : "text.disabled",
                                                    fontSize: 12,
                                                    fontWeight: isSelected
                                                        ? 800
                                                        : 600,
                                                    ".dark &": {
                                                        color: isSelected
                                                            ? "#FFFFFF"
                                                            : isCurrentMonth
                                                                ? "#E3E7EF"
                                                                : "#667080",
                                                    },
                                                }}
                                            >
                                                {date.getDate()}
                                            </Typography>
                                        </Box>

                                        {dayEvents.length > 0 && (
                                            <Typography
                                                sx={{
                                                    color: "text.secondary",
                                                    fontSize: 9.5,
                                                    ".dark &": {
                                                        color: "#8993A5",
                                                    },
                                                }}
                                            >
                                                {dayEvents.length} {dayEvents.length === 1 ? "event" : "events"}
                                            </Typography>
                                        )}
                                    </Stack>

                                    <Stack spacing={0.7}>
                                        {dayEvents.map((event) => (
                                            <CalendarEvent
                                                key={event.id}
                                                event={event}
                                            />
                                        ))}
                                    </Stack>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    sx={{
                        px: 3,
                        py: 2,
                        alignItems: { xs: "flex-start", sm: "center" },
                        justifyContent: "space-between",
                        gap: 1,
                    }}
                >
                    <Typography
                        sx={{
                            ...mutedTextSx,
                            fontSize: 11.5,
                        }}
                    >
                        {events.filter((event) =>
                            event.date.startsWith(
                                `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, "0")}`
                            )
                        ).length} events this month
                    </Typography>

                    <Stack
                        direction="row"
                        sx={{
                            alignItems: "center",
                            gap: 2,
                            flexWrap: "wrap",
                        }}
                    >
                        {[
                            { label: "Business", color: "#647CEB" },
                            { label: "Team", color: "#42A88B" },
                            { label: "Payroll", color: "#D69B48" },
                            { label: "Review", color: "#A47AE8" },
                        ].map((item) => (
                            <Stack
                                key={item.label}
                                direction="row"
                                sx={{
                                    alignItems: "center",
                                    gap: 0.7,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 7,
                                        height: 7,
                                        borderRadius: "50%",
                                        bgcolor: item.color,
                                    }}
                                />

                                <Typography
                                    sx={{
                                        color: "text.secondary",
                                        fontSize: 10.5,
                                    }}
                                >
                                    {item.label}
                                </Typography>
                            </Stack>
                        ))}
                    </Stack>
                </Stack>
            </Box>

            <NewEventDialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onSave={handleAddEvent}
                selectedDate={selectedDate}
            />
        </Box>
    )
}
