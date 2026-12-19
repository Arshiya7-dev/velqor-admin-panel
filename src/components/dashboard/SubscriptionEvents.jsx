'use client'

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const events = [
    { name: "Aaliyah Brooks", company: "Copperline Fitness", plan: "Starter", event: "New", change: "+$49", date: "Nov 2, 2026" },
    { name: "Amara Okafor", company: "Ferncliff Analytics", plan: "Scale", event: "New", change: "+$349", date: "Nov 21, 2026" },
    { name: "Arjun Mehta", company: "Arclight Robotics", plan: "Scale", event: "Renewed", change: "No change", date: "Nov 16, 2026" },
    { name: "Chloé Martin", company: "Juniper & Lane", plan: "Starter", event: "New", change: "+$49", date: "Nov 17, 2026" },
    { name: "Daniel Mensah", company: "Saltmarsh Media", plan: "Growth", event: "Downgrade", change: "−$220", date: "Nov 18, 2026" },
    { name: "Diego Herrera", company: "Montaña Verde Outfitters", plan: "Scale", event: "Upgrade", change: "+$220", date: "Nov 3, 2026" },
    { name: "Eilidh MacLeod", company: "Larkspur Learning", plan: "Growth", event: "Churned", change: "−$129", date: "Nov 15, 2026" },
    { name: "Fatima Zahra Benali", company: "Atlas Bloom Florists", plan: "Starter", event: "New", change: "+$49", date: "Nov 6, 2026" },
    { name: "Grace Liu", company: "Brightwater Dental Group", plan: "Enterprise", event: "Upgrade", change: "+$851", date: "Nov 12, 2026" },
    { name: "Hana Kobayashi", company: "Kestrel Aerial Survey", plan: "Scale", event: "Upgrade", change: "+$220", date: "Nov 19, 2026" },
    { name: "Ingrid Solberg", company: "Thistle & Pine Interiors", plan: "Growth", event: "Renewed", change: "No change", date: "Nov 8, 2026" },
    { name: "Kenji Watanabe", company: "Sumida Precision Parts", plan: "Scale", event: "New", change: "+$349", date: "Nov 7, 2026" },
    { name: "Konstantinos Papadimitriou-Hargreaves", company: "Basalt Engineering International Holdings", plan: "Enterprise", event: "New", change: "+$2,400", date: "Nov 18, 2026" },
    { name: "Leila Farahani", company: "Saffron Hall Events", plan: "Growth", event: "Churned", change: "−$129", date: "Nov 4, 2026" },
    { name: "Lukas Brenner", company: "Halden Supply", plan: "Growth", event: "Upgrade", change: "+$80", date: "Nov 21, 2026" },
    { name: "Marta Kowalczyk", company: "Fjordline Travel", plan: "Starter", event: "Downgrade", change: "−$80", date: "Nov 10, 2026" },
    { name: "Mateo Alvarez", company: "Mosswood Coffee Roasters", plan: "Starter", event: "Churned", change: "−$49", date: "Nov 20, 2026" },
    { name: "Noah Fischer", company: "Greywater Systems", plan: "Growth", event: "Upgrade", change: "+$80", date: "Nov 5, 2026" },
    { name: "Oluwaseun Adeyemi", company: "Riverbend Clinics", plan: "Growth", event: "New", change: "+$129", date: "Nov 11, 2026" },
    { name: "Priya Raman", company: "Tidewell Insurance", plan: "Enterprise", event: "Renewed", change: "No change", date: "Nov 20, 2026" },
    { name: "Rafael Duarte", company: "Cobalt Street Partners", plan: "Scale", event: "Churned", change: "−$349", date: "Nov 9, 2026" },
    { name: "Sofia Lindqvist", company: "Corvane Studio", plan: "Growth", event: "New", change: "+$129", date: "Nov 19, 2026" },
    { name: "Tomasz Nowak", company: "Pinecrest Legal", plan: "Scale", event: "New", change: "+$349", date: "Nov 14, 2026" },
    { name: "Yasmin Haddad", company: "Orchard Row Bakery", plan: "Growth", event: "Upgrade", change: "+$80", date: "Nov 13, 2026" },
];

const eventStyles = {
    New: {
        background: "rgba(34, 197, 94, 0.13)",
        color: "#16A34A",
    },
    Renewed: {
        background: "rgba(148, 163, 184, 0.16)",
        color: "#64748B",
    },
    Downgrade: {
        background: "rgba(249, 115, 22, 0.13)",
        color: "#EA580C",
    },
    Upgrade: {
        background: "rgba(59, 130, 246, 0.13)",
        color: "#2563EB",
    },
    Churned: {
        background: "rgba(239, 68, 68, 0.13)",
        color: "#DC2626",
    },
};

const eventOptions = ["All events", "New", "Renewed", "Downgrade", "Upgrade", "Churned",];

const rowsPerPage = 8;

const inputSx = {
    "& .MuiOutlinedInput-root": {
        color: "text.primary",
        bgcolor: "action.hover",
        borderRadius: "10px",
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
            bgcolor: "rgba(255,255,255,0.025)",
            "& fieldset": {
                borderColor: "rgba(255,255,255,0.09)",
            },
            "&:hover fieldset": {
                borderColor: "rgba(255,255,255,0.2)",
            },
        },
    },
    "& input::placeholder": {
        color: "text.secondary",
        opacity: 1,
    },
};

const cellBorderSx = {
    borderBottom: "1px solid",
    borderColor: "divider",
    ".dark &": {
        borderColor: "rgba(255,255,255,0.055)",
    },
};

export default function SubscriptionEvents() {
    const [search, setSearch] = useState("");
    const [selectedEvent, setSelectedEvent] = useState("All events");
    const [page, setPage] = useState(0);

    const filteredEvents = useMemo(() => {
        return events.filter((item) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                item.name.toLowerCase().includes(searchText) ||
                item.company.toLowerCase().includes(searchText) ||
                item.plan.toLowerCase().includes(searchText);

            const matchesEvent =
                selectedEvent === "All events" ||
                item.event === selectedEvent;

            return matchesSearch && matchesEvent;
        });
    }, [search, selectedEvent]);

    const totalPages = Math.ceil(filteredEvents.length / rowsPerPage);

    const visibleEvents = filteredEvents.slice(
        page * rowsPerPage,
        (page + 1) * rowsPerPage
    );

    const startEntry =
        filteredEvents.length === 0 ? 0 : page * rowsPerPage + 1;

    const endEntry = Math.min(
        (page + 1) * rowsPerPage,
        filteredEvents.length
    );

    const handleSearch = (value) => {
        setSearch(value);
        setPage(0);
    };

    const handleEventChange = (event) => {
        setSelectedEvent(event.target.value);
        setPage(0);
    };

    const getInitials = (name) => {
        const parts = name.trim().split(/\s+/);

        if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };

    return (
        <Box
            sx={{
                width: "calc(100% - 20px)",
                mx: "auto",
                mt: 5,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "24px",
                overflow: "hidden",
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.06)",
                },
            }}
        >
            <Box sx={{ px: 3, pt: 3, pb: 2 }}>
                <Typography
                    sx={{
                        color: "text.primary",
                        fontSize: 20,
                        fontWeight: 700,
                    }}
                >
                    Subscription events
                </Typography>

                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 13,
                        mt: 0.7,
                    }}
                >
                    New, changed and cancelled subscriptions this month
                </Typography>
            </Box>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                    px: 3,
                    pb: 3,
                    alignItems: { xs: "stretch", sm: "center" },
                }}
            >
                <TextField
                    size="small"
                    value={search}
                    onChange={(event) => handleSearch(event.target.value)}
                    placeholder="Name, company or plan"
                    sx={{
                        ...inputSx,
                        width: { xs: "100%", sm: 310 },
                    }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start" sx={{ ml: 0.5, mr: 1 }}>
                                    <SearchIcon
                                        sx={{
                                            color: "text.secondary",
                                            fontSize: 19,
                                        }}
                                    />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                <TextField
                    select
                    size="small"
                    value={selectedEvent}
                    onChange={handleEventChange}
                    sx={{
                        ...inputSx,
                        width: { xs: "100%", sm: 165 },
                        "& .MuiSvgIcon-root": {
                            color: "text.secondary",
                        },
                    }}
                    slotProps={{
                        select: {
                            MenuProps: {
                                slotProps: {
                                    paper: {
                                        sx: {
                                            bgcolor: "background.paper",
                                            color: "text.primary",
                                            border: "1px solid",
                                            borderColor: "divider",
                                            ".dark &": {
                                                bgcolor: "#222630",
                                                color: "#FFFFFF",
                                                borderColor: "rgba(255,255,255,0.08)",
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    }}
                >
                    {eventOptions.map((option) => (
                        <MenuItem
                            key={option}
                            value={option}
                            sx={{
                                fontSize: 13,
                                "&:hover": {
                                    bgcolor: "action.hover",
                                },
                                "&.Mui-selected": {
                                    bgcolor: "action.selected",
                                },
                            }}
                        >
                            {option}
                        </MenuItem>
                    ))}
                </TextField>
            </Stack>

            <TableContainer sx={{ overflowX: "auto" }}>
                <Table sx={{ minWidth: 850 }}>
                    <TableHead>
                        <TableRow
                            sx={{
                                bgcolor: "action.hover",
                                ".dark &": {
                                    bgcolor: "rgba(255,255,255,0.025)",
                                },
                            }}
                        >
                            {["Customer", "Plan", "Event", "MRR change", "Date"].map((heading) => (
                                <TableCell
                                    key={heading}
                                    sx={{
                                        color: "text.secondary",
                                        fontSize: 12,
                                        fontWeight: 600,
                                        ...cellBorderSx,
                                        py: 1.8,
                                        px: 3,
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {heading}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {visibleEvents.map((item) => {
                            const style = eventStyles[item.event];
                            const isPositive = item.change.startsWith("+");
                            const isNegative = item.change.startsWith("−");

                            return (
                                <TableRow
                                    key={`${item.name}-${item.company}`}
                                    sx={{
                                        "&:last-child td": {
                                            borderBottom: 0,
                                        },
                                        "&:hover": {
                                            bgcolor: "action.hover",
                                            ".dark &": {
                                                bgcolor: "rgba(255,255,255,0.025)",
                                            },
                                        },
                                    }}
                                >
                                    <TableCell
                                        sx={{
                                            px: 3,
                                            py: 1.7,
                                            ...cellBorderSx,
                                        }}
                                    >
                                        <Stack
                                            direction="row"
                                            spacing={1.5}
                                            sx={{ alignItems: "center" }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 36,
                                                    height: 36,
                                                    minWidth: 36,
                                                    borderRadius: "50%",
                                                    bgcolor: "#DBEAFE",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    color: "#2563EB",
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    ".dark &": {
                                                        bgcolor: "#1D304B",
                                                        color: "#7DD3FC",
                                                    },
                                                }}
                                            >
                                                {getInitials(item.name)}
                                            </Box>

                                            <Box sx={{ minWidth: 0 }}>
                                                <Typography
                                                    sx={{
                                                        color: "text.primary",
                                                        fontSize: 13,
                                                        fontWeight: 600,
                                                        whiteSpace: "nowrap",
                                                    }}
                                                >
                                                    {item.name}
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        color: "text.secondary",
                                                        fontSize: 11,
                                                        mt: 0.35,
                                                    }}
                                                >
                                                    {item.company}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            color: "text.primary",
                                            fontSize: 12,
                                            px: 3,
                                            py: 1.7,
                                            whiteSpace: "nowrap",
                                            ...cellBorderSx,
                                        }}
                                    >
                                        {item.plan}
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            px: 3,
                                            py: 1.7,
                                            ...cellBorderSx,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                gap: 1,
                                                px: 1.3,
                                                py: 0.65,
                                                borderRadius: "50px",
                                                bgcolor: style.background,
                                                color: style.color,
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 6,
                                                    height: 6,
                                                    borderRadius: "50%",
                                                    bgcolor: style.color,
                                                }}
                                            />

                                            <Typography
                                                sx={{
                                                    fontSize: 11,
                                                    fontWeight: 600,
                                                    color: "inherit",
                                                }}
                                            >
                                                {item.event}
                                            </Typography>
                                        </Box>
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            px: 3,
                                            py: 1.7,
                                            ...cellBorderSx,
                                            color: isPositive
                                                ? "success.main"
                                                : isNegative
                                                    ? "error.main"
                                                    : "text.secondary",
                                            fontSize: 12,
                                            fontWeight: 600,
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {item.change}
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            px: 3,
                                            py: 1.7,
                                            ...cellBorderSx,
                                            color: "text.secondary",
                                            fontSize: 12,
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {item.date}
                                    </TableCell>
                                </TableRow>
                            );
                        })}

                        {visibleEvents.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    align="center"
                                    sx={{
                                        py: 6,
                                        color: "text.secondary",
                                        borderBottom: 0,
                                        fontSize: 13,
                                    }}
                                >
                                    No events match your filters
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Stack
                direction="row"
                sx={{
                    px: 3,
                    py: 2,
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid",
                    borderColor: "divider",
                    flexWrap: "wrap",
                    gap: 2,
                    ".dark &": {
                        borderColor: "rgba(255,255,255,0.06)",
                    },
                }}
            >
                <Typography
                    sx={{
                        color: "text.secondary",
                        fontSize: 12,
                    }}
                >
                    Showing {startEntry}–{endEntry} of {filteredEvents.length} events
                </Typography>

                <Stack direction="row" spacing={1}>
                    <IconButton
                        disabled={page === 0}
                        onClick={() => setPage((prev) => prev - 1)}
                        sx={{
                            width: 34,
                            height: 34,
                            border: "1px solid",
                            borderColor: "divider",
                            color: "text.primary",
                            "&:hover": {
                                bgcolor: "action.hover",
                            },
                            "&.Mui-disabled": {
                                color: "text.disabled",
                                borderColor: "divider",
                            },
                            ".dark &": {
                                borderColor: "rgba(255,255,255,0.1)",
                                color: "#CBD5E1",
                                "&:hover": {
                                    bgcolor: "rgba(255,255,255,0.07)",
                                },
                                "&.Mui-disabled": {
                                    color: "rgba(255,255,255,0.2)",
                                    borderColor: "rgba(255,255,255,0.05)",
                                },
                            },
                        }}
                    >
                        <ChevronLeftIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                        disabled={page >= totalPages - 1 || totalPages === 0}
                        onClick={() => setPage((prev) => prev + 1)}
                        sx={{
                            width: 34,
                            height: 34,
                            border: "1px solid",
                            borderColor: "divider",
                            color: "text.primary",
                            "&:hover": {
                                bgcolor: "action.hover",
                            },
                            "&.Mui-disabled": {
                                color: "text.disabled",
                                borderColor: "divider",
                            },
                            ".dark &": {
                                borderColor: "rgba(255,255,255,0.1)",
                                color: "#CBD5E1",
                                "&:hover": {
                                    bgcolor: "rgba(255,255,255,0.07)",
                                },
                                "&.Mui-disabled": {
                                    color: "rgba(255,255,255,0.2)",
                                    borderColor: "rgba(255,255,255,0.05)",
                                },
                            },
                        }}
                    >
                        <ChevronRightIcon fontSize="small" />
                    </IconButton>
                </Stack>
            </Stack>
        </Box>
    )
}
