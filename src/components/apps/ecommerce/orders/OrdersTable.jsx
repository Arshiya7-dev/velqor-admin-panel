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
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import Divider from "@mui/material/Divider";
import SearchIcon from "@mui/icons-material/Search";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import FilterListOutlinedIcon from "@mui/icons-material/FilterListOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import orders from "@/data/orders";

const orderTabs = [
    { label: "All", count: "1,842" },
    { label: "Pending", count: "64" },
    { label: "Processing", count: "118" },
    { label: "Shipped", count: "352" },
    { label: "Delivered", count: "1,285" },
    { label: "Cancelled", count: "23" },
];

const columns = [
    { id: "order", label: "Order" },
    { id: "date", label: "Date" },
    { id: "customer", label: "Customer" },
    { id: "channel", label: "Channel" },
    { id: "items", label: "Items" },
    { id: "total", label: "Total" },
    { id: "payment", label: "Payment" },
    { id: "fulfilment", label: "Fulfilment" },
    { id: "actions", label: "Actions" },
];

const paymentStyles = {
    Paid: {
        color: "#047857",
        darkColor: "#55D6A3",
        backgroundColor: "rgba(16,185,129,0.12)",
        darkBackground: "rgba(42,180,125,0.16)",
        dot: "#42C994",
    },
    Pending: {
        color: "#B45309",
        darkColor: "#F2B766",
        backgroundColor: "rgba(217,145,55,0.12)",
        darkBackground: "rgba(217,145,55,0.16)",
        dot: "#E6A34B",
    },
    Refunded: {
        color: "#BE123C",
        darkColor: "#F28B9B",
        backgroundColor: "rgba(244,63,94,0.10)",
        darkBackground: "rgba(244,63,94,0.14)",
        dot: "#FB7185",
    },
};

const fulfilmentStyles = {
    Delivered: {
        color: "#047857",
        darkColor: "#55D6A3",
        backgroundColor: "rgba(16,185,129,0.12)",
        darkBackground: "rgba(42,180,125,0.16)",
        dot: "#42C994",
    },
    Shipped: {
        color: "#1D4ED8",
        darkColor: "#78A9FF",
        backgroundColor: "rgba(65,105,225,0.12)",
        darkBackground: "rgba(65,105,225,0.18)",
        dot: "#5791FF",
    },
    Processing: {
        color: "#6D28D9",
        darkColor: "#B9A1FF",
        backgroundColor: "rgba(139,92,246,0.12)",
        darkBackground: "rgba(139,92,246,0.16)",
        dot: "#A78BFA",
    },
    Pending: {
        color: "#B45309",
        darkColor: "#F2B766",
        backgroundColor: "rgba(217,145,55,0.12)",
        darkBackground: "rgba(217,145,55,0.16)",
        dot: "#E6A34B",
    },
    Cancelled: {
        color: "#BE123C",
        darkColor: "#F28B9B",
        backgroundColor: "rgba(244,63,94,0.10)",
        darkBackground: "rgba(244,63,94,0.14)",
        dot: "#FB7185",
    },
};

const menuPaperSx = {
    mt: 1,
    bgcolor: "background.paper",
    color: "text.primary",
    border: "1px solid",
    borderColor: "divider",
    ".dark &": {
        bgcolor: "#252A35",
        color: "#FFFFFF",
        borderColor: "rgba(255,255,255,0.1)",
    },
};

const controlSx = {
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
            borderColor: "#8B7BFF",
        },
        ".dark &": {
            color: "#FFFFFF",
            bgcolor: "rgba(255,255,255,0.025)",
            "& fieldset": {
                borderColor: "rgba(255,255,255,0.12)",
            },
            "&:hover fieldset": {
                borderColor: "rgba(255,255,255,0.24)",
            },
        },
    },
    "& .MuiSvgIcon-root": {
        color: "text.secondary",
        ".dark &": {
            color: "rgba(255,255,255,0.55)",
        },
    },
};

const checkboxSx = {
    color: "text.disabled",
    "&.Mui-checked, &.MuiCheckbox-indeterminate": {
        color: "#8B7BFF",
    },
    ".dark &": {
        color: "rgba(255,255,255,0.3)",
    },
};

function CardControls() {
    return (
        <Stack direction="row" spacing={1}>
            <IconButton
                size="small"
                sx={{
                    color: "text.disabled",
                    ".dark &": {
                        color: "rgba(255,255,255,0.42)",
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
                    ".dark &": {
                        color: "rgba(255,255,255,0.42)",
                    },
                }}
                aria-label="Resize card"
            >
                <SwapHorizIcon fontSize="small" />
            </IconButton>
        </Stack>
    );
}

function StatusBadge({ status, styles }) {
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

function getInitials(name) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();
}

function FilterSelect({ value, onChange, options, minWidth = 140 }) {
    return (
        <FormControl
            size="small"
            sx={{
                minWidth,
                ...controlSx,
            }}
        >
            <Select
                value={value}
                onChange={onChange}
                MenuProps={{
                    slotProps: {
                        paper: {
                            sx: {
                                ...menuPaperSx,
                                "& .MuiMenuItem-root": {
                                    fontSize: 12,
                                },
                            },
                        },
                    },
                }}
            >
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}

export default function OrdersTable() {
    const [activeTab, setActiveTab] = useState("All");
    const [search, setSearch] = useState("");
    const [paymentFilter, setPaymentFilter] = useState("All payments");
    const [channelFilter, setChannelFilter] = useState("All channels");
    const [fulfilmentFilter, setFulfilmentFilter] = useState("All");
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState([]);

    const [visibleColumns, setVisibleColumns] = useState(
        columns.map((column) => column.id)
    );

    const [filterAnchor, setFilterAnchor] = useState(null);
    const [columnAnchor, setColumnAnchor] = useState(null);
    const [actionAnchor, setActionAnchor] = useState(null);
    const [activeOrder, setActiveOrder] = useState(null);

    const filteredOrders = useMemo(() => {
        const query = search.trim().toLowerCase();

        return orders.filter((order) => {
            const matchesSearch =
                !query ||
                order.id.toLowerCase().includes(query) ||
                order.customer.toLowerCase().includes(query) ||
                order.email.toLowerCase().includes(query);

            const matchesTab =
                activeTab === "All" ||
                order.fulfilment === activeTab;

            const matchesPayment =
                paymentFilter === "All payments" ||
                order.payment === paymentFilter;

            const matchesChannel =
                channelFilter === "All channels" ||
                order.channel === channelFilter;

            const matchesFulfilment =
                fulfilmentFilter === "All" ||
                order.fulfilment === fulfilmentFilter;

            return (
                matchesSearch &&
                matchesTab &&
                matchesPayment &&
                matchesChannel &&
                matchesFulfilment
            );
        });
    }, [search, activeTab, paymentFilter, channelFilter, fulfilmentFilter,]);

    const pageCount = Math.max(
        1,
        Math.ceil(filteredOrders.length / rowsPerPage)
    );

    const currentPage = Math.min(page, pageCount);

    const visibleOrders = filteredOrders.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const visibleIds = visibleOrders.map((order) => order.id);

    const allVisibleSelected =
        visibleIds.length > 0 &&
        visibleIds.every((id) => selected.includes(id));

    const someVisibleSelected =
        visibleIds.some((id) => selected.includes(id));

    const startIndex =
        filteredOrders.length === 0
            ? 0
            : (currentPage - 1) * rowsPerPage + 1;

    const endIndex = Math.min(
        currentPage * rowsPerPage,
        filteredOrders.length
    );

    const handleSearch = (value) => {
        setSearch(value);
        setPage(1);
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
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

    const handleSelectOrder = (id, checked) => {
        setSelected((previous) =>
            checked
                ? [...previous, id]
                : previous.filter((selectedId) => selectedId !== id)
        );
    };

    const toggleColumn = (id) => {
        setVisibleColumns((previous) =>
            previous.includes(id)
                ? previous.filter((column) => column !== id)
                : [...previous, id]
        );
    };

    const handleActionOpen = (event, order) => {
        setActionAnchor(event.currentTarget);
        setActiveOrder(order);
    };

    const handleActionClose = () => {
        setActionAnchor(null);
        setActiveOrder(null);
    };

    const cellStyle = {
        borderBottom: "1px solid",
        borderColor: "divider",
        color: "text.secondary",
        fontSize: 12,
        whiteSpace: "nowrap",
        py: 1.8,
        px: 1.5,
        ".dark &": {
            borderColor: "rgba(255,255,255,0.07)",
            color: "rgba(255,255,255,0.68)",
        },
    };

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
                mt: 3,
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
                            ".dark &": {
                                color: "#FFFFFF",
                            },
                        }}
                    >
                        Orders
                    </Typography>

                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 12,
                            mt: 0.6,
                            ".dark &": {
                                color: "rgba(255,255,255,0.48)",
                            },
                        }}
                    >
                        Manage and track all customer orders
                    </Typography>
                </Box>

                <CardControls />
            </Stack>

            <Stack
                direction="row"
                spacing={2.5}
                sx={{
                    mt: 3,
                    overflowX: "auto",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    "&::-webkit-scrollbar": {
                        height: 0,
                    },
                    ".dark &": {
                        borderColor: "rgba(255,255,255,0.09)",
                    },
                }}
            >
                {orderTabs.map((tab) => {
                    const isActive = activeTab === tab.label;

                    return (
                        <Box
                            key={tab.label}
                            onClick={() => handleTabChange(tab.label)}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.8,
                                pb: 1.5,
                                px: 0.3,
                                cursor: "pointer",
                                flexShrink: 0,
                                borderBottom: isActive
                                    ? "2px solid #8B7BFF"
                                    : "2px solid transparent",
                                color: isActive ? "text.primary" : "text.secondary",
                                transition: "all 0.2s ease",
                                "&:hover": {
                                    color: "text.primary",
                                },
                                ".dark &": {
                                    color: isActive
                                        ? "#FFFFFF"
                                        : "rgba(255,255,255,0.48)",
                                    "&:hover": {
                                        color: "#FFFFFF",
                                    },
                                },
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 12,
                                    fontWeight: isActive ? 700 : 500,
                                }}
                            >
                                {tab.label}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 10,
                                    color: isActive ? "#7C3AED" : "text.disabled",
                                    ".dark &": {
                                        color: isActive
                                            ? "#B9A1FF"
                                            : "rgba(255,255,255,0.38)",
                                    },
                                }}
                            >
                                {tab.count}
                            </Typography>
                        </Box>
                    );
                })}
            </Stack>

            <Stack
                direction={{ xs: "column", lg: "row" }}
                spacing={1.5}
                sx={{
                    mt: 2.5,
                    alignItems: { xs: "stretch", lg: "center" },
                    justifyContent: "space-between",
                }}
            >
                <TextField
                    size="small"
                    value={search}
                    onChange={(event) => handleSearch(event.target.value)}
                    placeholder="Search orders, customers, emails..."
                    fullWidth
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon
                                        sx={{
                                            color: "text.disabled",
                                            fontSize: 19,
                                            ".dark &": {
                                                color: "rgba(255,255,255,0.42)",
                                            },
                                        }}
                                    />
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{
                        maxWidth: { lg: 320 },
                        ...controlSx,
                        "& input::placeholder": {
                            color: "text.disabled",
                            opacity: 1,
                            ".dark &": {
                                color: "rgba(255,255,255,0.4)",
                            },
                        },
                    }}
                />

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.2}
                    sx={{
                        alignItems: { xs: "stretch", sm: "center" },
                        flexWrap: "wrap",
                    }}
                >
                    <FilterSelect
                        value={paymentFilter}
                        onChange={(event) => {
                            setPaymentFilter(event.target.value);
                            setPage(1);
                        }}
                        options={[
                            { value: "All payments", label: "All payments" },
                            { value: "Paid", label: "Paid" },
                            { value: "Pending", label: "Pending" },
                            { value: "Refunded", label: "Refunded" },
                        ]}
                    />

                    <FilterSelect
                        value={channelFilter}
                        onChange={(event) => {
                            setChannelFilter(event.target.value);
                            setPage(1);
                        }}
                        options={[
                            { value: "All channels", label: "All channels" },
                            { value: "Online store", label: "Online store" },
                            { value: "Marketplace", label: "Marketplace" },
                            { value: "Kovra POS", label: "Kovra POS" },
                            { value: "Social shop", label: "Social shop" },
                        ]}
                    />

                    <Button
                        variant="outlined"
                        startIcon={<FilterListOutlinedIcon />}
                        onClick={(event) => setFilterAnchor(event.currentTarget)}
                        sx={{
                            height: 40,
                            color: "text.secondary",
                            borderColor: "divider",
                            borderRadius: "9px",
                            fontSize: 12,
                            textTransform: "none",
                            whiteSpace: "nowrap",
                            "&:hover": {
                                borderColor: "text.disabled",
                                bgcolor: "action.hover",
                            },
                            ".dark &": {
                                color: "rgba(255,255,255,0.75)",
                                borderColor: "rgba(255,255,255,0.12)",
                            },
                        }}
                    >
                        Filters
                    </Button>

                    <Button
                        variant="outlined"
                        startIcon={<ViewColumnOutlinedIcon />}
                        onClick={(event) => setColumnAnchor(event.currentTarget)}
                        sx={{
                            height: 40,
                            color: "text.secondary",
                            borderColor: "divider",
                            borderRadius: "9px",
                            fontSize: 12,
                            textTransform: "none",
                            whiteSpace: "nowrap",
                            "&:hover": {
                                borderColor: "text.disabled",
                                bgcolor: "action.hover",
                            },
                            ".dark &": {
                                color: "rgba(255,255,255,0.75)",
                                borderColor: "rgba(255,255,255,0.12)",
                            },
                        }}
                    >
                        Columns
                    </Button>
                </Stack>
            </Stack>

            <Menu
                anchorEl={filterAnchor}
                open={Boolean(filterAnchor)}
                onClose={() => setFilterAnchor(null)}
                slotProps={{
                    paper: {
                        sx: {
                            ...menuPaperSx,
                            p: 1.5,
                            width: 220,
                        },
                    },
                }}
            >
                <Typography
                    sx={{
                        fontSize: 12,
                        fontWeight: 700,
                        px: 1,
                        pb: 1,
                    }}
                >
                    Fulfilment status
                </Typography>

                {["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map(
                    (status) => (
                        <MenuItem
                            key={status}
                            selected={fulfilmentFilter === status}
                            onClick={() => {
                                setFulfilmentFilter(status);
                                setPage(1);
                                setFilterAnchor(null);
                            }}
                            sx={{
                                fontSize: 12,
                                borderRadius: 1,
                            }}
                        >
                            {status}
                        </MenuItem>
                    )
                )}

                <Divider
                    sx={{
                        borderColor: "divider",
                        my: 1,
                        ".dark &": {
                            borderColor: "rgba(255,255,255,0.1)",
                        },
                    }}
                />

                <MenuItem
                    onClick={() => {
                        setPaymentFilter("All payments");
                        setChannelFilter("All channels");
                        setFulfilmentFilter("All");
                        setActiveTab("All");
                        setPage(1);
                        setFilterAnchor(null);
                    }}
                    sx={{
                        fontSize: 12,
                        color: "#7C3AED",
                        ".dark &": {
                            color: "#A78BFA",
                        },
                    }}
                >
                    Clear all filters
                </MenuItem>
            </Menu>

            <Menu
                anchorEl={columnAnchor}
                open={Boolean(columnAnchor)}
                onClose={() => setColumnAnchor(null)}
                slotProps={{
                    paper: {
                        sx: {
                            ...menuPaperSx,
                            minWidth: 175,
                        },
                    },
                }}
            >
                <Typography
                    sx={{
                        fontSize: 12,
                        fontWeight: 700,
                        px: 2,
                        py: 1,
                    }}
                >
                    Visible columns
                </Typography>

                {columns.map((column) => (
                    <MenuItem
                        key={column.id}
                        onClick={() => toggleColumn(column.id)}
                        sx={{
                            fontSize: 12,
                            py: 0.4,
                        }}
                    >
                        <Checkbox
                            size="small"
                            checked={visibleColumns.includes(column.id)}
                            sx={{
                                color: "text.disabled",
                                "&.Mui-checked": {
                                    color: "#8B7BFF",
                                },
                                ".dark &": {
                                    color: "rgba(255,255,255,0.35)",
                                },
                            }}
                        />
                        {column.label}
                    </MenuItem>
                ))}
            </Menu>

            {selected.length > 0 && (
                <Stack
                    direction="row"
                    sx={{
                        mt: 2,
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        bgcolor: "rgba(139,92,246,0.08)",
                        border: "1px solid rgba(139,92,246,0.2)",
                        borderRadius: "9px",
                        px: 1.5,
                        py: 1,
                        ".dark &": {
                            bgcolor: "rgba(139,92,246,0.1)",
                        },
                    }}
                >
                    <Typography
                        sx={{
                            color: "#6D28D9",
                            fontSize: 12,
                            ".dark &": {
                                color: "#C4B5FD",
                            },
                        }}
                    >
                        {selected.length} orders selected
                    </Typography>

                    <Button
                        size="small"
                        onClick={() => setSelected([])}
                        sx={{
                            color: "#6D28D9",
                            fontSize: 11,
                            textTransform: "none",
                            ".dark &": {
                                color: "#C4B5FD",
                            },
                        }}
                    >
                        Clear selection
                    </Button>
                </Stack>
            )}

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
                        ".dark &": {
                            bgcolor: "rgba(255,255,255,0.18)",
                        },
                    },
                }}
            >
                <Table
                    sx={{
                        minWidth: 1120,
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
                                        someVisibleSelected && !allVisibleSelected
                                    }
                                    onChange={(event) =>
                                        handleSelectAll(event.target.checked)
                                    }
                                    sx={checkboxSx}
                                />
                            </TableCell>

                            {columns.map((column) =>
                                visibleColumns.includes(column.id) ? (
                                    <TableCell
                                        key={column.id}
                                        sx={{
                                            ...cellStyle,
                                            color: "text.secondary",
                                            fontSize: 11,
                                            fontWeight: 600,
                                            ".dark &": {
                                                color: "rgba(255,255,255,0.48)",
                                            },
                                        }}
                                    >
                                        {column.label}
                                    </TableCell>
                                ) : null
                            )}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {visibleOrders.map((order) => (
                            <TableRow
                                key={order.id}
                                hover
                                sx={{
                                    "&:hover": {
                                        bgcolor: "action.hover",
                                    },
                                    ".dark &": {
                                        "&:hover": {
                                            bgcolor: "rgba(255,255,255,0.025)",
                                        },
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
                                        checked={selected.includes(order.id)}
                                        onChange={(event) =>
                                            handleSelectOrder(
                                                order.id,
                                                event.target.checked
                                            )
                                        }
                                        sx={checkboxSx}
                                    />
                                </TableCell>

                                {visibleColumns.includes("order") && (
                                    <TableCell sx={cellStyle}>
                                        <Typography
                                            sx={{
                                                color: "#7C3AED",
                                                fontSize: 12,
                                                fontWeight: 700,
                                                ".dark &": {
                                                    color: "#A78BFA",
                                                },
                                            }}
                                        >
                                            #{order.id}
                                        </Typography>
                                    </TableCell>
                                )}

                                {visibleColumns.includes("date") && (
                                    <TableCell sx={{ ...cellStyle, minWidth: 120 }}>
                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                color: "text.primary",
                                                ".dark &": {
                                                    color: "#FFFFFF",
                                                },
                                            }}
                                        >
                                            {order.date}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontSize: 10.5,
                                                color: "text.secondary",
                                                mt: 0.3,
                                                ".dark &": {
                                                    color: "rgba(255,255,255,0.42)",
                                                },
                                            }}
                                        >
                                            {order.time}
                                        </Typography>
                                    </TableCell>
                                )}

                                {visibleColumns.includes("customer") && (
                                    <TableCell sx={{ ...cellStyle, minWidth: 210 }}>
                                        <Stack
                                            direction="row"
                                            spacing={1.2}
                                            sx={{ alignItems: "center" }}
                                        >
                                            <Avatar
                                                sx={{
                                                    width: 34,
                                                    height: 34,
                                                    bgcolor: "#EDE9FE",
                                                    color: "#6D28D9",
                                                    fontSize: 11,
                                                    fontWeight: 600,
                                                    ".dark &": {
                                                        bgcolor: "#252D49",
                                                        color: "#A9BCFF",
                                                    },
                                                }}
                                            >
                                                {getInitials(order.customer)}
                                            </Avatar>

                                            <Box>
                                                <Typography
                                                    sx={{
                                                        color: "text.primary",
                                                        fontSize: 12,
                                                        fontWeight: 600,
                                                        lineHeight: 1.5,
                                                        ".dark &": {
                                                            color: "#FFFFFF",
                                                        },
                                                    }}
                                                >
                                                    {order.customer}
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        color: "text.secondary",
                                                        fontSize: 10.5,
                                                        mt: 0.2,
                                                        ".dark &": {
                                                            color: "rgba(255,255,255,0.43)",
                                                        },
                                                    }}
                                                >
                                                    {order.email}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                )}

                                {visibleColumns.includes("channel") && (
                                    <TableCell sx={cellStyle}>
                                        {order.channel}
                                    </TableCell>
                                )}

                                {visibleColumns.includes("items") && (
                                    <TableCell sx={cellStyle}>
                                        {order.items}
                                    </TableCell>
                                )}

                                {visibleColumns.includes("total") && (
                                    <TableCell
                                        sx={{
                                            ...cellStyle,
                                            color: "text.primary",
                                            fontWeight: 700,
                                            ".dark &": {
                                                color: "#FFFFFF",
                                            },
                                        }}
                                    >
                                        ${order.total.toFixed(2)}
                                    </TableCell>
                                )}

                                {visibleColumns.includes("payment") && (
                                    <TableCell sx={cellStyle}>
                                        <StatusBadge
                                            status={order.payment}
                                            styles={paymentStyles}
                                        />
                                    </TableCell>
                                )}

                                {visibleColumns.includes("fulfilment") && (
                                    <TableCell sx={cellStyle}>
                                        <StatusBadge
                                            status={order.fulfilment}
                                            styles={fulfilmentStyles}
                                        />
                                    </TableCell>
                                )}

                                {visibleColumns.includes("actions") && (
                                    <TableCell sx={cellStyle}>
                                        <IconButton
                                            size="small"
                                            onClick={(event) =>
                                                handleActionOpen(event, order)
                                            }
                                            sx={{
                                                color: "text.secondary",
                                                "&:hover": {
                                                    color: "text.primary",
                                                    bgcolor: "action.hover",
                                                },
                                                ".dark &": {
                                                    color: "rgba(255,255,255,0.55)",
                                                    "&:hover": {
                                                        color: "#FFFFFF",
                                                        bgcolor: "rgba(255,255,255,0.08)",
                                                    },
                                                },
                                            }}
                                        >
                                            <MoreHorizIcon fontSize="small" />
                                        </IconButton>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))}

                        {visibleOrders.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={visibleColumns.length + 1}
                                    sx={{
                                        ...cellStyle,
                                        textAlign: "center",
                                        py: 5,
                                        color: "text.secondary",
                                        ".dark &": {
                                            color: "rgba(255,255,255,0.45)",
                                        },
                                    }}
                                >
                                    No orders found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Menu
                anchorEl={actionAnchor}
                open={Boolean(actionAnchor)}
                onClose={handleActionClose}
                slotProps={{
                    paper: {
                        sx: menuPaperSx,
                    },
                }}
            >
                <MenuItem
                    onClick={() => {
                        if (activeOrder) {
                            window.alert(`Order #${activeOrder.id}`);
                        }
                        handleActionClose();
                    }}
                    sx={{
                        fontSize: 12,
                        gap: 1,
                    }}
                >
                    <VisibilityOutlinedIcon sx={{ fontSize: 17 }} />
                    View order
                </MenuItem>
            </Menu>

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
                    sx={{
                        alignItems: "center",
                        flexWrap: "wrap",
                    }}
                >
                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 11,
                            ".dark &": {
                                color: "rgba(255,255,255,0.48)",
                            },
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
                                ".dark &": {
                                    color: "#FFFFFF",
                                    "& fieldset": {
                                        borderColor: "rgba(255,255,255,0.13)",
                                    },
                                },
                            },
                            "& .MuiSvgIcon-root": {
                                color: "text.secondary",
                                fontSize: 18,
                                ".dark &": {
                                    color: "rgba(255,255,255,0.55)",
                                },
                            },
                        }}
                    >
                        <Select
                            value={rowsPerPage}
                            onChange={(event) => {
                                setRowsPerPage(Number(event.target.value));
                                setPage(1);
                            }}
                            MenuProps={{
                                slotProps: {
                                    paper: {
                                        sx: menuPaperSx,
                                    },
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
                            ".dark &": {
                                color: "rgba(255,255,255,0.48)",
                            },
                        }}
                    >
                        Showing {startIndex}–{endIndex} of {filteredOrders.length} orders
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
                            ".dark &": {
                                color: "rgba(255,255,255,0.58)",
                                borderColor: "rgba(255,255,255,0.1)",
                            },
                        },
                        "& .MuiPaginationItem-root.Mui-selected": {
                            bgcolor: "#8B7BFF",
                            color: "#FFFFFF",
                            borderColor: "#8B7BFF",
                            fontWeight: 700,
                            "&:hover": {
                                bgcolor: "#8B7BFF",
                            },
                        },
                        "& .MuiPaginationItem-previousNext": {
                            color: "text.secondary",
                            ".dark &": {
                                color: "rgba(255,255,255,0.7)",
                            },
                        },
                    }}
                />
            </Stack>
        </Box>
    )
}