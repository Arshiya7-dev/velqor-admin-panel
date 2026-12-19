'use client'

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Checkbox from "@mui/material/Checkbox";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Pagination from "@mui/material/Pagination";
import SearchIcon from "@mui/icons-material/Search";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";

const employees = [
    { id: 1, name: "Aaliyah Brooks", role: "Product designer", team: "Product", manager: "Chloé Martin", status: "Contract signed", startDate: "Dec 8, 2026" },
    { id: 2, name: "Diego Herrera", role: "Support specialist", team: "Customer success", manager: "Yasmin Haddad", status: "Onboarding", startDate: "Nov 10, 2026" },
    { id: 3, name: "Fatima Zahra Benali", role: "People partner", team: "People", manager: "Amara Okafor", status: "Onboarding", startDate: "Nov 3, 2026" },
    { id: 4, name: "Ingrid Solberg", role: "Content marketer", team: "Marketing", manager: "Sofia Lindqvist", status: "Completed", startDate: "Oct 20, 2026" },
    { id: 5, name: "Kenji Watanabe", role: "Data engineer", team: "Engineering", manager: "Arjun Mehta", status: "Completed", startDate: "Oct 13, 2026" },
    { id: 6, name: "Leila Farahani", role: "Account executive", team: "Sales", manager: "Lukas Brenner", status: "Contract signed", startDate: "Dec 1, 2026" },
    { id: 7, name: "Noah Fischer", role: "Senior backend engineer", team: "Engineering", manager: "Rafael Duarte", status: "Onboarding", startDate: "Nov 17, 2026" },
    { id: 8, name: "Oluwaseun Adeyemi", role: "Sales development rep", team: "Sales", manager: "Lukas Brenner", status: "Completed", startDate: "Sep 29, 2026" },
];

function CardControls() {
    return (
        <Stack direction="row" spacing={1}>
            <IconButton size="small" sx={{ color: "text.disabled" }} aria-label="Drag card">
                <DragIndicatorIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: "text.disabled" }} aria-label="Resize card">
                <SwapHorizIcon fontSize="small" />
            </IconButton>
        </Stack>
    );
}

function StatusBadge({ status }) {
    const styles = {
        "Contract signed": {
            color: "#2563EB",
            background: "rgba(59,130,246,0.12)",
            darkColor: "#93C5FD",
            dot: "#5791FF",
        },
        Onboarding: {
            color: "#B45309",
            background: "rgba(217,145,55,0.13)",
            darkColor: "#F2B766",
            dot: "#E6A34B",
        },
        Completed: {
            color: "#15803D",
            background: "rgba(34,197,94,0.12)",
            darkColor: "#55D6A3",
            dot: "#42C994",
        },
    };

    const style = styles[status];

    return (
        <Chip
            size="small"
            label={
                <Stack direction="row" spacing={0.8} sx={{ alignItems: "center" }}>
                    <Box
                        sx={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            bgcolor: style.dot,
                            flexShrink: 0,
                        }}
                    />
                    <span>{status}</span>
                </Stack>
            }
            sx={{
                height: 26,
                borderRadius: "7px",
                color: style.color,
                bgcolor: style.background,
                fontSize: 11,
                fontWeight: 600,
                "& .MuiChip-label": { px: 1 },

                ".dark &": {
                    color: style.darkColor,
                },
            }}
        />
    );
}

function getInitials(name) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();
}

const selectMenuProps = {
    paper: {
        sx: {
            bgcolor: "background.paper",
            color: "text.primary",
            border: "1px solid",
            borderColor: "divider",
            "& .MuiMenuItem-root": { fontSize: 12 },
        },
    },
};

export default function NewHires() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState([]);

    const filteredEmployees = useMemo(() => {
        const query = search.trim().toLowerCase();

        return employees.filter((employee) => {
            const matchesSearch =
                !query ||
                employee.name.toLowerCase().includes(query) ||
                employee.role.toLowerCase().includes(query) ||
                employee.team.toLowerCase().includes(query);

            const matchesStatus = statusFilter === "All" || employee.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter]);

    const pageCount = Math.max(1, Math.ceil(filteredEmployees.length / rowsPerPage));
    const currentPage = Math.min(page, pageCount);

    const visibleEmployees = filteredEmployees.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const visibleIds = visibleEmployees.map((employee) => employee.id);

    const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selected.includes(id));

    const handleSearch = (value) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (event) => {
        setStatusFilter(event.target.value);
        setPage(1);
    };

    const handleRowsChange = (event) => {
        setRowsPerPage(Number(event.target.value));
        setPage(1);
    };

    const handleSelectAll = (checked) => {
        if (checked) {
            setSelected((previous) => [...new Set([...previous, ...visibleIds])]);
        } else {
            setSelected((previous) => previous.filter((id) => !visibleIds.includes(id)));
        }
    };

    const handleSelectEmployee = (id, checked) => {
        setSelected((previous) =>
            checked
                ? [...previous, id]
                : previous.filter((selectedId) => selectedId !== id)
        );
    };

    const startIndex = filteredEmployees.length === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;

    const endIndex = Math.min(currentPage * rowsPerPage, filteredEmployees.length);

    const cellStyle = {
        borderBottom: "1px solid",
        borderColor: "divider",
        color: "text.secondary",
        fontSize: 12,
        whiteSpace: "nowrap",
        py: 1.8,
        px: 1.5,
    };

    const fieldStyles = {
        "& .MuiOutlinedInput-root": {
            height: 40,
            borderRadius: "9px",
            color: "text.primary",
            bgcolor: "background.default",
            fontSize: 12,
            "& fieldset": { borderColor: "divider" },
            "&:hover fieldset": { borderColor: "text.disabled" },
            "&.Mui-focused fieldset": { borderColor: "primary.main" },
        },
        "& .MuiSvgIcon-root": { color: "text.secondary" },
    };

    return (
        <Box
            sx={{
                width: "100%",
                minWidth: 0,
                bgcolor: "background.paper",
                color: "text.primary",
                borderRadius: "24px",
                p: { xs: 2, md: 3 },
                mt: 3,
                mb: 3,

                ".dark &": {
                    bgcolor: "#171A22",
                },
            }}
        >
            <Stack
                direction="row"
                sx={{
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 2,
                }}
            >
                <Box>
                    <Typography sx={{ color: "text.primary", fontSize: 18, fontWeight: 600 }}>
                        New hires
                    </Typography>
                    <Typography sx={{ color: "text.secondary", fontSize: 12, mt: 0.6 }}>
                        Onboarding progress for recent and upcoming starters
                    </Typography>
                </Box>
                <CardControls />
            </Stack>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ mt: 2.5, alignItems: { xs: "stretch", sm: "center" } }}
            >
                <TextField
                    size="small"
                    value={search}
                    onChange={(event) => handleSearch(event.target.value)}
                    placeholder="Name, role or team"
                    fullWidth
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: "text.secondary", fontSize: 19 }} />
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{
                        maxWidth: { sm: 310 },
                        ...fieldStyles,
                        "& input::placeholder": {
                            color: "text.secondary",
                            opacity: 1,
                        },
                    }}
                />

                <FormControl size="small" sx={{ minWidth: 155, ...fieldStyles }}>
                    <Select
                        value={statusFilter}
                        onChange={handleStatusChange}
                        slotProps={{ paper: selectMenuProps.paper }}
                    >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="Contract signed">Contract signed</MenuItem>
                        <MenuItem value="Onboarding">Onboarding</MenuItem>
                        <MenuItem value="Completed">Completed</MenuItem>
                    </Select>
                </FormControl>
            </Stack>

            <TableContainer
                sx={{
                    mt: 1.5,
                    overflowX: "auto",
                    "&::-webkit-scrollbar": { height: 5 },
                    "&::-webkit-scrollbar-thumb": {
                        bgcolor: "text.disabled",
                        borderRadius: 5,
                    },
                }}
            >
                <Table sx={{ minWidth: 790, borderCollapse: "separate", borderSpacing: 0 }}>
                    <TableHead>
                        <TableRow>
                            <TableCell
                                padding="checkbox"
                                sx={{ ...cellStyle, width: 42, pl: 0.5 }}
                            >
                                <Checkbox
                                    size="small"
                                    checked={allVisibleSelected}
                                    indeterminate={
                                        visibleIds.some((id) => selected.includes(id)) &&
                                        !allVisibleSelected
                                    }
                                    onChange={(event) => handleSelectAll(event.target.checked)}
                                    sx={{
                                        color: "text.disabled",
                                        "&.Mui-checked, &.MuiCheckbox-indeterminate": {
                                            color: "primary.main",
                                        },
                                    }}
                                />
                            </TableCell>

                            {["Employee", "Team", "Manager", "Onboarding", "Start date"].map((heading) => (
                                <TableCell
                                    key={heading}
                                    sx={{
                                        ...cellStyle,
                                        color: "text.secondary",
                                        fontSize: 11,
                                        fontWeight: 600,
                                    }}
                                >
                                    {heading}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {visibleEmployees.map((employee) => (
                            <TableRow
                                key={employee.id}
                                hover
                                sx={{
                                    "&:hover": {
                                        bgcolor: "action.hover",
                                    },
                                }}
                            >
                                <TableCell padding="checkbox" sx={{ ...cellStyle, pl: 0.5 }}>
                                    <Checkbox
                                        size="small"
                                        checked={selected.includes(employee.id)}
                                        onChange={(event) =>
                                            handleSelectEmployee(employee.id, event.target.checked)
                                        }
                                        sx={{
                                            color: "text.disabled",
                                            "&.Mui-checked": { color: "primary.main" },
                                        }}
                                    />
                                </TableCell>

                                <TableCell sx={{ ...cellStyle, minWidth: 220 }}>
                                    <Stack direction="row" spacing={1.3} sx={{ alignItems: "center" }}>
                                        <Avatar
                                            sx={{
                                                width: 34,
                                                height: 34,
                                                bgcolor: "action.selected",
                                                color: "primary.main",
                                                fontSize: 11,
                                                fontWeight: 600,
                                            }}
                                        >
                                            {getInitials(employee.name)}
                                        </Avatar>

                                        <Box>
                                            <Typography sx={{ color: "text.primary", fontSize: 12, fontWeight: 600, lineHeight: 1.5 }}>
                                                {employee.name}
                                            </Typography>
                                            <Typography sx={{ color: "text.secondary", fontSize: 10.5, mt: 0.2 }}>
                                                {employee.role}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                </TableCell>

                                <TableCell sx={cellStyle}>{employee.team}</TableCell>
                                <TableCell sx={cellStyle}>{employee.manager}</TableCell>
                                <TableCell sx={cellStyle}>
                                    <StatusBadge status={employee.status} />
                                </TableCell>
                                <TableCell sx={cellStyle}>{employee.startDate}</TableCell>
                            </TableRow>
                        ))}

                        {visibleEmployees.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={6}
                                    sx={{
                                        ...cellStyle,
                                        textAlign: "center",
                                        py: 5,
                                        color: "text.secondary",
                                    }}
                                >
                                    No employees found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                sx={{
                    alignItems: { xs: "flex-start", sm: "center" },
                    justifyContent: "space-between",
                    gap: 2,
                    pt: 2,
                    mt: 0.5,
                }}
            >
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    <Typography sx={{ color: "text.secondary", fontSize: 11 }}>
                        Rows
                    </Typography>

                    <FormControl
                        size="small"
                        sx={{
                            minWidth: 65,
                            "& .MuiOutlinedInput-root": {
                                height: 30,
                                borderRadius: "7px",
                                color: "text.primary",
                                fontSize: 11,
                                "& fieldset": { borderColor: "divider" },
                            },
                            "& .MuiSvgIcon-root": {
                                color: "text.secondary",
                                fontSize: 18,
                            },
                        }}
                    >
                        <Select
                            value={rowsPerPage}
                            onChange={handleRowsChange}
                            slotProps={{ paper: selectMenuProps.paper }}
                        >
                            <MenuItem value={5}>5</MenuItem>
                            <MenuItem value={10}>10</MenuItem>
                            <MenuItem value={25}>25</MenuItem>
                        </Select>
                    </FormControl>

                    <Typography sx={{ color: "text.secondary", fontSize: 11, whiteSpace: "nowrap" }}>
                        {startIndex}–{endIndex} of {filteredEmployees.length}
                    </Typography>
                </Stack>

                <Pagination
                    count={pageCount}
                    page={currentPage}
                    onChange={(_, value) => setPage(value)}
                    size="small"
                    shape="rounded"
                    siblingCount={0}
                    boundaryCount={1}
                    sx={{
                        "& .MuiPaginationItem-root": {
                            minWidth: 30,
                            height: 30,
                            borderRadius: "7px",
                            color: "text.secondary",
                            fontSize: 11,
                            border: "1px solid",
                            borderColor: "divider",
                        },
                        "& .MuiPaginationItem-root.Mui-selected": {
                            bgcolor: "primary.main",
                            color: "#FFFFFF",
                            borderColor: "primary.main",
                            fontWeight: 700,
                            "&:hover": { bgcolor: "primary.dark" },
                        },
                        "& .MuiPaginationItem-previousNext": {
                            color: "text.secondary",
                        },
                    }}
                />
            </Stack>
        </Box>
    )
}
