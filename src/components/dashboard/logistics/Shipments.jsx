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
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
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

const shipments = [
    {
        id: "SHP-80421",
        from: "Rotterdam",
        to: "Leipzig",
        customer: "Marlow Freight Co.",
        status: "In transit",
        progress: 62,
        eta: "Nov 22, 2026",
    },
    {
        id: "SHP-80420",
        from: "Valencia",
        to: "Lyon",
        customer: "Halden Supply",
        status: "Delivered",
        progress: 100,
        eta: "Nov 21, 2026",
    },
    {
        id: "SHP-80419",
        from: "Gdańsk",
        to: "Prague",
        customer: "Fjordline Travel",
        status: "Delayed",
        progress: 41,
        eta: "Nov 23, 2026",
    },
    {
        id: "SHP-80418",
        from: "Antwerp",
        to: "Munich",
        customer: "Basalt Engineering International Holdings",
        status: "In transit",
        progress: 78,
        eta: "Nov 22, 2026",
    },
    {
        id: "SHP-80417",
        from: "Hamburg",
        to: "Copenhagen",
        customer: "Greywater Systems",
        status: "Out for delivery",
        progress: 92,
        eta: "Nov 21, 2026",
    },
    {
        id: "SHP-80416",
        from: "Milan",
        to: "Zurich",
        customer: "Atlas Bloom Florists",
        status: "Delivered",
        progress: 100,
        eta: "Nov 20, 2026",
    },
    {
        id: "SHP-80415",
        from: "Lisbon",
        to: "Madrid",
        customer: "Montaña Verde Outfitters",
        status: "Exception",
        progress: 55,
        eta: "Nov 24, 2026",
    },
    {
        id: "SHP-80414",
        from: "Dublin",
        to: "Manchester",
        customer: "Copperline Fitness",
        status: "In transit",
        progress: 34,
        eta: "Nov 23, 2026",
    },
    {
        id: "SHP-80413",
        from: "Vienna",
        to: "Budapest",
        customer: "Sumida Precision Parts",
        status: "Delivered",
        progress: 100,
        eta: "Nov 20, 2026",
    },
    {
        id: "SHP-80412",
        from: "Oslo",
        to: "Gothenburg",
        customer: "Thistle & Pine Interiors",
        status: "Out for delivery",
        progress: 88,
        eta: "Nov 21, 2026",
    },
    {
        id: "SHP-80411",
        from: "Marseille",
        to: "Turin",
        customer: "Orchard Row Bakery",
        status: "In transit",
        progress: 47,
        eta: "Nov 22, 2026",
    },
    {
        id: "SHP-80410",
        from: "Brussels",
        to: "Amsterdam",
        customer: "Saltmarsh Media",
        status: "Delivered",
        progress: 100,
        eta: "Nov 19, 2026",
    },
];

const statusStyles = {
    "In transit": {
        color: "#2563EB",
        backgroundColor: "#DBEAFE",
        dot: "#5791FF",
        darkColor: "#78A9FF",
        darkBackground: "rgba(65,105,225,0.18)",
    },
    Delivered: {
        color: "#15803D",
        backgroundColor: "#DCFCE7",
        dot: "#42C994",
        darkColor: "#55D6A3",
        darkBackground: "rgba(42,180,125,0.16)",
    },
    Delayed: {
        color: "#B45309",
        backgroundColor: "#FEF3C7",
        dot: "#E6A34B",
        darkColor: "#F2B766",
        darkBackground: "rgba(217,145,55,0.16)",
    },
    "Out for delivery": {
        color: "#4F46E5",
        backgroundColor: "#E0E7FF",
        dot: "#818CF8",
        darkColor: "#A5B4FC",
        darkBackground: "rgba(99,102,241,0.18)",
    },
    Exception: {
        color: "#DC2626",
        backgroundColor: "#FEE2E2",
        dot: "#EF6464",
        darkColor: "#FCA5A5",
        darkBackground: "rgba(220,65,65,0.16)",
    },
};

function CardControls() {
    return (
        <Stack direction="row" spacing={1}>
            <IconButton
                size="small"
                sx={{
                    color: "text.disabled",
                    "&:hover": {
                        bgcolor: "action.hover",
                    },
                }}
                aria-label="Drag card"
            >
                <DragIndicatorIcon fontSize="small" />
            </IconButton>

            <IconButton
                size="small"
                sx={{
                    color: "text.disabled",
                    "&:hover": {
                        bgcolor: "action.hover",
                    },
                }}
                aria-label="Resize card"
            >
                <SwapHorizIcon fontSize="small" />
            </IconButton>
        </Stack>
    );
}

function StatusBadge({ status }) {
    const style = statusStyles[status];

    return (
        <Chip
            size="small"
            label={
                <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                >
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
                bgcolor: style.backgroundColor,
                fontSize: 11,
                fontWeight: 600,
                "& .MuiChip-label": {
                    px: 1,
                },

                ".dark &": {
                    color: style.darkColor,
                    bgcolor: style.darkBackground,
                },
            }}
        />
    );
}

const cellStyle = {
    borderBottom: "1px solid",
    borderColor: "divider",
    color: "text.secondary",
    fontSize: 12,
    whiteSpace: "nowrap",
    py: 1.8,
    px: 1.5,
};

const menuPaperSx = {
    bgcolor: "background.paper",
    color: "text.primary",
    border: "1px solid",
    borderColor: "divider",

    ".dark &": {
        bgcolor: "#252A35",
        color: "#FFFFFF",
        borderColor: "rgba(255,255,255,0.1)",
    },

    "& .MuiMenuItem-root": {
        fontSize: 12,
    },
};

export default function Shipments() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState([]);

    const filteredShipments = useMemo(() => {
        const query = search.trim().toLowerCase();

        return shipments.filter((shipment) => {
            const matchesSearch =
                !query ||
                shipment.id.toLowerCase().includes(query) ||
                shipment.from.toLowerCase().includes(query) ||
                shipment.to.toLowerCase().includes(query) ||
                shipment.customer.toLowerCase().includes(query);

            const matchesStatus =
                statusFilter === "All" ||
                shipment.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter]);

    const pageCount = Math.max(
        1,
        Math.ceil(filteredShipments.length / rowsPerPage)
    );

    const currentPage = Math.min(page, pageCount);

    const visibleShipments = filteredShipments.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const visibleIds = visibleShipments.map(
        (shipment) => shipment.id
    );

    const allVisibleSelected =
        visibleIds.length > 0 &&
        visibleIds.every((id) => selected.includes(id));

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
            setSelected((previous) => [
                ...new Set([...previous, ...visibleIds]),
            ]);
        } else {
            setSelected((previous) =>
                previous.filter((id) => !visibleIds.includes(id))
            );
        }
    };

    const handleSelectShipment = (id, checked) => {
        setSelected((previous) =>
            checked
                ? [...previous, id]
                : previous.filter((selectedId) => selectedId !== id)
        );
    };

    const startIndex = filteredShipments.length === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;

    const endIndex = Math.min(
        currentPage * rowsPerPage,
        filteredShipments.length
    );

    return (
        <Box
            sx={{
                width: "100%",
                minWidth: 0,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "24px",
                p: { xs: 2, md: 3 },
                mt: 3.75,
                mb: 3,

                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "#292D38",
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
                    <Typography
                        sx={{
                            color: "text.primary",
                            fontSize: 18,
                            fontWeight: 600,
                        }}
                    >
                        Shipments
                    </Typography>

                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 12,
                            mt: 0.6,
                        }}
                    >
                        Track active and recent shipments
                    </Typography>
                </Box>

                <CardControls />
            </Stack>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{
                    mt: 2.5,
                    alignItems: { xs: "stretch", sm: "center" },
                }}
            >
                <TextField
                    size="small"
                    value={search}
                    onChange={(event) =>
                        handleSearch(event.target.value)
                    }
                    placeholder="Shipment, city or customer"
                    fullWidth
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon
                                        sx={{
                                            color: "text.disabled",
                                            fontSize: 19,
                                        }}
                                    />
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{
                        maxWidth: { sm: 340 },
                        "& .MuiOutlinedInput-root": {
                            height: 40,
                            borderRadius: "9px",
                            color: "text.primary",
                            bgcolor: "action.hover",
                            fontSize: 12,

                            "& fieldset": {
                                borderColor: "divider",
                            },

                            "&:hover fieldset": {
                                borderColor: "text.disabled",
                            },

                            "&.Mui-focused fieldset": {
                                borderColor: "primary.main",
                            },
                        },

                        "& input::placeholder": {
                            color: "text.disabled",
                            opacity: 1,
                        },
                    }}
                />

                <FormControl
                    size="small"
                    sx={{
                        minWidth: 175,

                        "& .MuiOutlinedInput-root": {
                            height: 40,
                            borderRadius: "9px",
                            color: "text.primary",
                            bgcolor: "action.hover",
                            fontSize: 12,

                            "& fieldset": {
                                borderColor: "divider",
                            },
                        },

                        "& .MuiSvgIcon-root": {
                            color: "text.secondary",
                        },
                    }}
                >
                    <Select
                        value={statusFilter}
                        onChange={handleStatusChange}
                        slotProps={{
                            paper: {
                                sx: menuPaperSx,
                            },
                        }}
                    >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="In transit">In transit</MenuItem>
                        <MenuItem value="Out for delivery">
                            Out for delivery
                        </MenuItem>
                        <MenuItem value="Delivered">Delivered</MenuItem>
                        <MenuItem value="Delayed">Delayed</MenuItem>
                        <MenuItem value="Exception">Exception</MenuItem>
                    </Select>
                </FormControl>
            </Stack>

            <TableContainer
                sx={{
                    mt: 1.5,
                    overflowX: "auto",

                    "&::-webkit-scrollbar": {
                        height: 5,
                    },

                    "&::-webkit-scrollbar-thumb": {
                        bgcolor: "action.disabled",
                        borderRadius: 5,
                    },
                }}
            >
                <Table
                    sx={{
                        minWidth: 1050,
                        borderCollapse: "separate",
                        borderSpacing: 0,
                    }}
                >
                    <TableHead>
                        <TableRow>
                            <TableCell
                                padding="checkbox"
                                sx={{
                                    ...cellStyle,
                                    width: 42,
                                    pl: 0.5,
                                }}
                            >
                                <Checkbox
                                    size="small"
                                    checked={allVisibleSelected}
                                    indeterminate={
                                        visibleIds.some((id) =>
                                            selected.includes(id)
                                        ) && !allVisibleSelected
                                    }
                                    onChange={(event) =>
                                        handleSelectAll(
                                            event.target.checked
                                        )
                                    }
                                    sx={{
                                        color: "text.disabled",

                                        "&.Mui-checked, &.MuiCheckbox-indeterminate": {
                                            color: "primary.main",
                                        },
                                    }}
                                />
                            </TableCell>

                            {[
                                "Shipment",
                                "From",
                                "To",
                                "Customer",
                                "Status",
                                "Progress",
                                "ETA",
                            ].map((heading) => (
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
                        {visibleShipments.map((shipment) => (
                            <TableRow
                                key={shipment.id}
                                hover
                                sx={{
                                    "&:hover": {
                                        bgcolor: "action.hover",
                                    },
                                }}
                            >
                                <TableCell
                                    padding="checkbox"
                                    sx={{
                                        ...cellStyle,
                                        pl: 0.5,
                                    }}
                                >
                                    <Checkbox
                                        size="small"
                                        checked={selected.includes(
                                            shipment.id
                                        )}
                                        onChange={(event) =>
                                            handleSelectShipment(
                                                shipment.id,
                                                event.target.checked
                                            )
                                        }
                                        sx={{
                                            color: "text.disabled",

                                            "&.Mui-checked": {
                                                color: "primary.main",
                                            },
                                        }}
                                    />
                                </TableCell>

                                <TableCell
                                    sx={{
                                        ...cellStyle,
                                        color: "text.primary",
                                        fontWeight: 600,
                                    }}
                                >
                                    {shipment.id}
                                </TableCell>

                                <TableCell sx={cellStyle}>
                                    {shipment.from}
                                </TableCell>

                                <TableCell sx={cellStyle}>
                                    {shipment.to}
                                </TableCell>

                                <TableCell
                                    sx={{
                                        ...cellStyle,
                                        minWidth: 210,
                                        maxWidth: 260,
                                        whiteSpace: "normal",
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {shipment.customer}
                                </TableCell>

                                <TableCell sx={cellStyle}>
                                    <StatusBadge status={shipment.status} />
                                </TableCell>

                                <TableCell
                                    sx={{
                                        ...cellStyle,
                                        minWidth: 135,
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        sx={{ alignItems: "center" }}
                                    >
                                        <LinearProgress
                                            variant="determinate"
                                            value={shipment.progress}
                                            sx={{
                                                flex: 1,
                                                height: 5,
                                                borderRadius: 5,
                                                bgcolor: "action.selected",

                                                "& .MuiLinearProgress-bar": {
                                                    bgcolor: "primary.main",
                                                    borderRadius: 5,
                                                },
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                color: "text.secondary",
                                                fontSize: 11,
                                                minWidth: 30,
                                                textAlign: "right",
                                            }}
                                        >
                                            {shipment.progress}%
                                        </Typography>
                                    </Stack>
                                </TableCell>

                                <TableCell sx={cellStyle}>
                                    {shipment.eta}
                                </TableCell>
                            </TableRow>
                        ))}

                        {visibleShipments.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={8}
                                    sx={{
                                        ...cellStyle,
                                        textAlign: "center",
                                        py: 5,
                                        color: "text.secondary",
                                    }}
                                >
                                    No shipments found.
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
                <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center" }}
                >
                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 11,
                        }}
                    >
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

                                "& fieldset": {
                                    borderColor: "divider",
                                },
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
                            slotProps={{
                                paper: {
                                    sx: menuPaperSx,
                                },
                            }}
                        >
                            <MenuItem value={5}>5</MenuItem>
                            <MenuItem value={10}>10</MenuItem>
                            <MenuItem value={25}>25</MenuItem>
                        </Select>
                    </FormControl>

                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 11,
                            whiteSpace: "nowrap",
                        }}
                    >
                        {startIndex}–{endIndex} of {filteredShipments.length}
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

                            "&:hover": {
                                bgcolor: "primary.dark",
                            },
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