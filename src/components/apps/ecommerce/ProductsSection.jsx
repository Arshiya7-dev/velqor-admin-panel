'use client'

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import useProductsStore from "@/stores/useProductsStore";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Chip from "@mui/material/Chip";
import Pagination from "@mui/material/Pagination";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Divider from "@mui/material/Divider";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";

const PRODUCTS_PER_PAGE = 8;

const tabOptions = [
    { value: "all", label: "All products" },
    { value: "Active", label: "Active" },
    { value: "Draft", label: "Draft" },
    { value: "Archived", label: "Archived" },
];

const categoryOptions = [
    "All categories",
    "Audio",
    "Wearables",
    "Footwear",
    "Bags",
    "Home & Living",
    "Accessories",
    "Apparel",
];

const stockOptions = [
    "Any stock level",
    "In stock",
    "Low stock",
    "Out of stock",
];

const priceOptions = [
    "$0 – $500",
    "$0 – $50",
    "$50 – $100",
    "$100 – $200",
    "$200 – $500",
];

const ratingOptions = [
    "Any rating",
    "4.5 and above",
    "4.0 and above",
    "Below 4.0",
];

const menuPaperSx = {
    bgcolor: "background.paper",
    color: "text.primary",
    border: "1px solid",
    borderColor: "divider",
    borderRadius: "12px",
    mt: 1,
    ".dark &": {
        bgcolor: "#20232C",
        color: "#E5E7EB",
        borderColor: "#303440",
    },
    "& .MuiMenuItem-root": {
        fontSize: 13,
        minHeight: 38,
    },
    "& .MuiMenuItem-root:hover": {
        bgcolor: "action.hover",
    },
    "& .MuiMenuItem-root.Mui-selected": {
        bgcolor: "action.selected",
    },
    ".dark & .MuiMenuItem-root:hover": {
        bgcolor: "#303644",
    },
    ".dark & .MuiMenuItem-root.Mui-selected": {
        bgcolor: "#303F91",
    },
};

const filterSelectSx = {
    height: 40,
    borderRadius: "10px",
    color: "text.primary",
    fontSize: 13,
    bgcolor: "background.default",
    ".dark &": {
        color: "#E5E7EB",
        bgcolor: "#20232C",
    },
    "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "divider",
    },
    ".dark & .MuiOutlinedInput-notchedOutline": {
        borderColor: "#303440",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "text.secondary",
    },
    ".dark &:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "#454B59",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "primary.main",
    },
    "& .MuiSelect-icon": {
        color: "text.secondary",
    },
    ".dark & .MuiSelect-icon": {
        color: "#9299A8",
    },
};

function FilterSelect({ value, onChange, options, icon, minWidth = 155 }) {
    return (
        <FormControl size="small" sx={{ minWidth }}>
            <Select
                value={value}
                onChange={(event) => onChange(event.target.value)}
                displayEmpty
                startAdornment={
                    icon ? (
                        <InputAdornment position="start">
                            {icon}
                        </InputAdornment>
                    ) : null
                }
                MenuProps={{
                    slotProps: {
                        paper: {
                            sx: menuPaperSx,
                        },
                    },
                }}
                sx={filterSelectSx}
            >
                {options.map((option, index) => (
                    <MenuItem key={`${option}-${index}`} value={option}>
                        {option}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}

function ProductImage({ src, name }) {
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        setImageError(false);
    }, [src]);

    return (
        <Box
            sx={{
                width: "100%",
                height: 180,
                position: "relative",
                overflow: "hidden",
                borderRadius: "12px",
                bgcolor: "action.hover",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                ".dark &": {
                    bgcolor: "#252A35",
                },
            }}
        >
            {src && !imageError ? (
                <Box
                    component="img"
                    src={src}
                    alt={name || "Product image"}
                    onError={() => setImageError(true)}
                    sx={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                    }}
                />
            ) : (
                <Stack
                    sx={{
                        alignItems: "center",
                        justifyContent: "center",
                        color: "text.disabled",
                        gap: 1,
                    }}
                >
                    <ImageOutlinedIcon sx={{ fontSize: 38 }} />
                    <Typography fontSize={11}>
                        Image unavailable
                    </Typography>
                </Stack>
            )}
        </Box>
    );
}

function ProductCard({product, selected, selectionKey, isDeleting, onSelect, onOpen, onDelete,}) {
    const status = product.status || "Draft";

    const statusStyles = {
        Active: {
            color: "#16A34A",
            bgcolor: "rgba(22,163,74,0.12)",
            darkColor: "#4ADE80",
        },
        Draft: {
            color: "#64748B",
            bgcolor: "rgba(100,116,139,0.12)",
            darkColor: "#A1A1AA",
        },
        Archived: {
            color: "#64748B",
            bgcolor: "rgba(100,116,139,0.12)",
            darkColor: "#A1A1AA",
        },
    };

    const currentStatus = statusStyles[status] || statusStyles.Draft;

    return (
        <Box
            sx={{
                minWidth: 0,
                overflow: "hidden",
                p: 1.5,
                borderRadius: "18px",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                transition: "border-color 0.2s ease, transform 0.2s ease",
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "#292D38",
                },
                "&:hover": {
                    borderColor: "primary.light",
                    transform: "translateY(-2px)",
                },
                ".dark &:hover": {
                    borderColor: "#454C5E",
                },
            }}
        >
            <Box sx={{ position: "relative" }}>
                <ProductImage src={product.image} name={product.name} />

                <Checkbox
                    checked={selected}
                    onChange={(event) =>
                        onSelect(selectionKey, event.target.checked)
                    }
                    size="small"
                    sx={{
                        position: "absolute",
                        top: 8,
                        left: 8,
                        p: 0.25,
                        color: "#FFFFFF",
                        bgcolor: "rgba(15,18,26,0.72)",
                        borderRadius: "5px",
                        "&.Mui-checked": {
                            color: "#FFFFFF",
                        },
                        "&:hover": {
                            bgcolor: "rgba(15,18,26,0.9)",
                        },
                    }}
                />
            </Box>

            <Box sx={{ pt: 1.7 }}>
                <Tooltip title={product.name || ""} placement="top">
                    <Typography
                        onClick={onOpen}
                        sx={{
                            color: "text.primary",
                            fontSize: 14,
                            fontWeight: 600,
                            lineHeight: 1.5,
                            cursor: "pointer",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            ".dark &": {
                                color: "#F3F4F6",
                            },
                            "&:hover": {
                                color: "primary.main",
                            },
                            ".dark &:hover": {
                                color: "#8FA2FF",
                            },
                        }}
                    >
                        {product.name}
                    </Typography>
                </Tooltip>

                <Typography
                    sx={{
                        mt: 0.4,
                        color: "text.secondary",
                        fontSize: 11,
                    }}
                >
                    SKU: {product.sku || "—"}
                </Typography>

                <Stack
                    direction="row"
                    sx={{
                        mt: 1.5,
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1,
                    }}
                >
                    <Typography
                        sx={{
                            color: "text.primary",
                            fontSize: 15,
                            fontWeight: 700,
                            ".dark &": {
                                color: "#F3F4F6",
                            },
                        }}
                    >
                        ${Number(product.price || 0).toLocaleString("en-US")}
                    </Typography>

                    <Stack
                        direction="row"
                        sx={{
                            alignItems: "center",
                            gap: 0.4,
                            minWidth: 0,
                        }}
                    >
                        <StarRoundedIcon
                            sx={{ color: "#FBBF24", fontSize: 16 }}
                        />

                        <Typography
                            sx={{
                                color: "text.secondary",
                                fontSize: 11,
                                whiteSpace: "nowrap",
                                ".dark &": {
                                    color: "#D1D5DB",
                                },
                            }}
                        >
                            {Number(product.rating || 0) > 0
                                ? Number(product.rating).toFixed(1)
                                : "—"}{" "}
                            ({Number(product.sold || 0).toLocaleString("en-US")})
                        </Typography>
                    </Stack>
                </Stack>

                <Stack
                    direction="row"
                    sx={{
                        mt: 1.5,
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Chip
                        label={status}
                        size="small"
                        sx={{
                            height: 24,
                            color: currentStatus.color,
                            bgcolor: currentStatus.bgcolor,
                            fontSize: 10,
                            fontWeight: 600,
                            borderRadius: "7px",
                            ".dark &": {
                                color: currentStatus.darkColor,
                            },
                            "& .MuiChip-label": {
                                px: 1,
                            },
                        }}
                    />

                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: 11,
                        }}
                    >
                        Stock: {Number(product.stock || 0)}
                    </Typography>
                </Stack>
            </Box>

            <Divider sx={{ my: 1.4, borderColor: "divider" }} />

            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: 0.5,
                }}
            >
                <Tooltip title="View product">
                    <IconButton
                        size="small"
                        onClick={onOpen}
                        sx={{
                            color: "text.secondary",
                            "&:hover": {
                                color: "primary.main",
                                bgcolor: "action.hover",
                            },
                            ".dark &": {
                                color: "#A1A8B7",
                            },
                            ".dark &:hover": {
                                color: "#8FA2FF",
                                bgcolor: "rgba(99,119,229,0.12)",
                            },
                        }}
                    >
                        <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>

                <Tooltip title="Edit product">
                    <IconButton
                        size="small"
                        onClick={onOpen}
                        sx={{
                            color: "text.secondary",
                            "&:hover": {
                                color: "primary.main",
                                bgcolor: "action.hover",
                            },
                            ".dark &": {
                                color: "#A1A8B7",
                            },
                            ".dark &:hover": {
                                color: "#8FA2FF",
                                bgcolor: "rgba(99,119,229,0.12)",
                            },
                        }}
                    >
                        <EditOutlinedIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>

                <Tooltip title="Delete product">
                    <IconButton
                        size="small"
                        disabled={isDeleting}
                        onClick={onDelete}
                        sx={{
                            color: "error.main",
                            "&:hover": {
                                color: "error.dark",
                                bgcolor: "rgba(239,68,68,0.08)",
                            },
                            ".dark &": {
                                color: "#F87171",
                            },
                            ".dark &:hover": {
                                color: "#FCA5A5",
                                bgcolor: "rgba(239,68,68,0.12)",
                            },
                        }}
                    >
                        {isDeleting ? (
                            <CircularProgress size={18} color="inherit" />
                        ) : (
                            <DeleteOutlineOutlinedIcon sx={{ fontSize: 18 }} />
                        )}
                    </IconButton>
                </Tooltip>
            </Stack>
        </Box>
    );
}

export default function ProductsSection() {
    const router = useRouter();

    const products = useProductsStore((state) => state.products);
    const loading = useProductsStore((state) => state.loading);
    const error = useProductsStore((state) => state.error);
    const deletingId = useProductsStore((state) => state.deletingId);
    const fetchProducts = useProductsStore((state) => state.fetchProducts);
    const deleteProduct = useProductsStore((state) => state.deleteProduct);
    const clearError = useProductsStore((state) => state.clearError);

    const [selectedIds, setSelectedIds] = useState(() => new Set());
    const [activeTab, setActiveTab] = useState("all");
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All categories");
    const [stock, setStock] = useState("Any stock level");
    const [price, setPrice] = useState("$0 – $500");
    const [rating, setRating] = useState("Any rating");
    const [showMoreFilters, setShowMoreFilters] = useState(false);
    const [page, setPage] = useState(1);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const tabCounts = useMemo(
        () => ({
            all: products.length,
            Active: products.filter((product) => product.status === "Active").length,
            Draft: products.filter((product) => product.status === "Draft").length,
            Archived: products.filter((product) => product.status === "Archived").length,
        }),
        [products]
    );

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesTab =
                activeTab === "all" || product.status === activeTab;

            const searchValue = search.trim().toLowerCase();

            const matchesSearch =
                !searchValue ||
                product.name?.toLowerCase().includes(searchValue) ||
                product.sku?.toLowerCase().includes(searchValue) ||
                product.category?.toLowerCase().includes(searchValue);

            const matchesCategory =
                category === "All categories" || product.category === category;

            const productStock = Number(product.stock || 0);
            let matchesStock = true;

            if (stock === "In stock") {
                matchesStock = productStock > 15;
            } else if (stock === "Low stock") {
                matchesStock = productStock > 0 && productStock <= 15;
            } else if (stock === "Out of stock") {
                matchesStock = productStock === 0;
            }

            const productPrice = Number(product.price || 0);
            let matchesPrice = true;

            if (price === "$0 – $50") {
                matchesPrice = productPrice >= 0 && productPrice <= 50;
            } else if (price === "$50 – $100") {
                matchesPrice = productPrice > 50 && productPrice <= 100;
            } else if (price === "$100 – $200") {
                matchesPrice = productPrice > 100 && productPrice <= 200;
            } else if (price === "$200 – $500") {
                matchesPrice = productPrice > 200 && productPrice <= 500;
            }

            const productRating = Number(product.rating || 0);
            let matchesRating = true;

            if (rating === "4.5 and above") {
                matchesRating = productRating >= 4.5;
            } else if (rating === "4.0 and above") {
                matchesRating = productRating >= 4;
            } else if (rating === "Below 4.0") {
                matchesRating = productRating > 0 && productRating < 4;
            }

            return (
                matchesTab &&
                matchesSearch &&
                matchesCategory &&
                matchesStock &&
                matchesPrice &&
                matchesRating
            );
        });
    }, [products, activeTab, search, category, stock, price, rating]);

    useEffect(() => {
        setPage(1);
    }, [activeTab, search, category, stock, price, rating]);

    const totalPages = Math.ceil(
        filteredProducts.length / PRODUCTS_PER_PAGE
    );

    const paginatedProducts = useMemo(() => {
        const startIndex = (page - 1) * PRODUCTS_PER_PAGE;
        return filteredProducts.slice(
            startIndex,
            startIndex + PRODUCTS_PER_PAGE
        );
    }, [filteredProducts, page]);

    useEffect(() => {
        if (totalPages > 0 && page > totalPages) {
            setPage(totalPages);
        }
    }, [page, totalPages]);

    const firstItem =
        filteredProducts.length === 0
            ? 0
            : (page - 1) * PRODUCTS_PER_PAGE + 1;

    const lastItem = Math.min(
        page * PRODUCTS_PER_PAGE,
        filteredProducts.length
    );

    const handleSelectProduct = (selectionKey, checked) => {
        setSelectedIds((previous) => {
            const next = new Set(previous);

            if (checked) {
                next.add(selectionKey);
            } else {
                next.delete(selectionKey);
            }

            return next;
        });
    };

    const handleOpenProduct = () => {
        router.push("/apps/ecommerce/product-details");
    };

    const handleDeleteProduct = async (product, selectionKey) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${product.name}"?`
        );

        if (!confirmed) return;

        const success = await deleteProduct(product.id);

        if (success) {
            setSelectedIds((previous) => {
                const next = new Set(previous);
                next.delete(selectionKey);
                return next;
            });
        }
    };

    const handleResetFilters = () => {
        setActiveTab("all");
        setSearch("");
        setCategory("All categories");
        setStock("Any stock level");
        setPrice("$0 – $500");
        setRating("Any rating");
        setPage(1);
    };

    return (
        <Box
            sx={{
                mt: 3,
                p: { xs: 1.5, sm: 2.5 },
                borderRadius: "24px",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "#292D38",
                },
            }}
        >
            <Box sx={{ borderBottom: "1px solid", borderColor: "divider", mb: 2.5 }}>
                <Tabs
                    value={activeTab}
                    onChange={(event, value) => setActiveTab(value)}
                    variant="scrollable"
                    scrollButtons="auto"
                    allowScrollButtonsMobile
                    sx={{
                        minHeight: 44,
                        "& .MuiTab-root": {
                            minHeight: 44,
                            textTransform: "none",
                            color: "text.secondary",
                            fontSize: 13,
                            fontWeight: 500,
                            px: 2,
                        },
                        "& .Mui-selected": {
                            color: "primary.main",
                        },
                        ".dark & .MuiTab-root": {
                            color: "#9299A8",
                        },
                        ".dark & .Mui-selected": {
                            color: "#FFFFFF !important",
                        },
                        "& .MuiTabs-indicator": {
                            height: 2,
                            borderRadius: "4px",
                            bgcolor: "primary.main",
                        },
                        ".dark & .MuiTabs-indicator": {
                            bgcolor: "#8295FF",
                        },
                    }}
                >
                    {tabOptions.map((tab, index) => (
                        <Tab
                            key={`tab-${tab.value}-${index}`}
                            value={tab.value}
                            label={
                                <Stack
                                    direction="row"
                                    sx={{ alignItems: "center", gap: 1 }}
                                >
                                    <span>{tab.label}</span>
                                    <Box
                                        component="span"
                                        sx={{
                                            fontSize: 10,
                                            color:
                                                activeTab === tab.value
                                                    ? "primary.main"
                                                    : "text.secondary",
                                            bgcolor:
                                                activeTab === tab.value
                                                    ? "action.selected"
                                                    : "action.hover",
                                            px: 0.8,
                                            py: 0.2,
                                            borderRadius: "6px",
                                            ".dark &": {
                                                color:
                                                    activeTab === tab.value
                                                        ? "#C7D2FE"
                                                        : "#858D9D",
                                                bgcolor:
                                                    activeTab === tab.value
                                                        ? "rgba(99,119,229,0.18)"
                                                        : "#292D38",
                                            },
                                        }}
                                    >
                                        {tabCounts[tab.value]}
                                    </Box>
                                </Stack>
                            }
                        />
                    ))}
                </Tabs>
            </Box>

            <Stack
                direction={{ xs: "column", lg: "row" }}
                sx={{
                    alignItems: { xs: "stretch", lg: "center" },
                    justifyContent: "space-between",
                    gap: 1.5,
                }}
            >
                <OutlinedInput
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search products..."
                    size="small"
                    startAdornment={
                        <InputAdornment position="start">
                            <SearchOutlinedIcon
                                sx={{
                                    color: "text.secondary",
                                    fontSize: 19,
                                }}
                            />
                        </InputAdornment>
                    }
                    sx={{
                        width: { xs: "100%", lg: 240 },
                        height: 40,
                        borderRadius: "10px",
                        bgcolor: "background.default",
                        color: "text.primary",
                        fontSize: 13,
                        ".dark &": {
                            bgcolor: "#20232C",
                            color: "#E5E7EB",
                        },
                        "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "divider",
                        },
                        ".dark & .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#303440",
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: "text.secondary",
                        },
                        ".dark &:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#454B59",
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                            borderColor: "primary.main",
                        },
                        "& input::placeholder": {
                            color: "text.secondary",
                            opacity: 1,
                        },
                        ".dark & input::placeholder": {
                            color: "#858D9D",
                        },
                    }}
                />

                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        gap: 1,
                        flexWrap: "wrap",
                    }}
                >
                    <FilterSelect
                        value={category}
                        onChange={setCategory}
                        options={categoryOptions}
                        icon={<LayersOutlinedIcon sx={{ color: "text.secondary", fontSize: 17 }} />}
                        minWidth={155}
                    />

                    <FilterSelect
                        value={stock}
                        onChange={setStock}
                        options={stockOptions}
                        icon={<Inventory2OutlinedIcon sx={{ color: "text.secondary", fontSize: 17 }} />}
                        minWidth={155}
                    />

                    <FilterSelect
                        value={price}
                        onChange={setPrice}
                        options={priceOptions}
                        icon={<AttachMoneyOutlinedIcon sx={{ color: "text.secondary", fontSize: 17 }} />}
                        minWidth={135}
                    />

                    <Button
                        onClick={() =>
                            setShowMoreFilters((previous) => !previous)
                        }
                        startIcon={<TuneOutlinedIcon />}
                        sx={{
                            height: 40,
                            px: 1.5,
                            borderRadius: "10px",
                            border: "1px solid",
                            borderColor: "divider",
                            color: "text.primary",
                            textTransform: "none",
                            fontSize: 12,
                            whiteSpace: "nowrap",
                            "&:hover": {
                                bgcolor: "action.hover",
                                borderColor: "text.secondary",
                            },
                            ".dark &": {
                                borderColor: "#303440",
                                color: "#C4CAD5",
                            },
                            ".dark &:hover": {
                                bgcolor: "#252A35",
                                borderColor: "#454B59",
                            },
                        }}
                    >
                        More filters
                    </Button>
                </Stack>
            </Stack>

            <Collapse in={showMoreFilters}>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    sx={{
                        mt: 2,
                        alignItems: { xs: "stretch", sm: "center" },
                        gap: 1.5,
                    }}
                >
                    <FilterSelect
                        value={rating}
                        onChange={setRating}
                        options={ratingOptions}
                        icon={<StarRoundedIcon sx={{ color: "#FBBF24", fontSize: 17 }} />}
                        minWidth={170}
                    />

                    <Button
                        onClick={handleResetFilters}
                        startIcon={<FilterAltOutlinedIcon />}
                        sx={{
                            height: 40,
                            color: "primary.main",
                            textTransform: "none",
                            fontSize: 12,
                            ".dark &": {
                                color: "#A5B4FC",
                            },
                        }}
                    >
                        Reset filters
                    </Button>
                </Stack>
            </Collapse>

            {error && (
                <Alert
                    severity="error"
                    onClose={clearError}
                    sx={{ mt: 2, borderRadius: "10px" }}
                >
                    {error}
                </Alert>
            )}

            {loading ? (
                <Stack
                    sx={{
                        minHeight: 300,
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <CircularProgress
                        size={30}
                        sx={{
                            color: "primary.main",
                            ".dark &": { color: "#8295FF" },
                        }}
                    />
                    <Typography
                        sx={{
                            mt: 1.5,
                            color: "text.secondary",
                            fontSize: 13,
                        }}
                    >
                        Loading products...
                    </Typography>
                </Stack>
            ) : (
                <>
                    {paginatedProducts.length > 0 ? (
                        <Box
                            sx={{
                                mt: 2.5,
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "repeat(2, minmax(0, 1fr))",
                                    md: "repeat(3, minmax(0, 1fr))",
                                    xl: "repeat(4, minmax(0, 1fr))",
                                },
                                columnGap: 2,
                                rowGap: 5,
                            }}
                        >
                            {paginatedProducts.map((product, index) => {
                                const selectionKey = String(
                                    product.sku || product.id || `product-${index}`
                                );

                                return (
                                    <ProductCard
                                        key={selectionKey}
                                        product={product}
                                        selectionKey={selectionKey}
                                        selected={selectedIds.has(selectionKey)}
                                        isDeleting={
                                            String(deletingId) === String(product.id)
                                        }
                                        onSelect={handleSelectProduct}
                                        onOpen={handleOpenProduct}
                                        onDelete={() =>
                                            handleDeleteProduct(product, selectionKey)
                                        }
                                    />
                                );
                            })}
                        </Box>
                    ) : (
                        <Stack
                            sx={{
                                minHeight: 260,
                                alignItems: "center",
                                justifyContent: "center",
                                textAlign: "center",
                            }}
                        >
                            <Typography
                                sx={{
                                    color: "text.primary",
                                    fontSize: 15,
                                    fontWeight: 600,
                                    ".dark &": { color: "#E5E7EB" },
                                }}
                            >
                                No products found
                            </Typography>

                            <Typography
                                sx={{
                                    mt: 0.7,
                                    color: "text.secondary",
                                    fontSize: 12,
                                }}
                            >
                                Try changing your search or filters.
                            </Typography>

                            <Button
                                onClick={handleResetFilters}
                                sx={{
                                    mt: 1.5,
                                    color: "primary.main",
                                    textTransform: "none",
                                    ".dark &": { color: "#A5B4FC" },
                                }}
                            >
                                Clear filters
                            </Button>
                        </Stack>
                    )}

                    <Divider
                        sx={{
                            mt: 2.5,
                            mb: 2,
                            borderColor: "divider",
                        }}
                    />

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        sx={{
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 2,
                        }}
                    >
                        <Typography
                            sx={{
                                color: "text.secondary",
                                fontSize: 12,
                            }}
                        >
                            Showing {firstItem}–{lastItem} of{" "}
                            {filteredProducts.length} products
                        </Typography>

                        {totalPages > 1 && (
                            <Pagination
                                count={totalPages}
                                page={page}
                                onChange={(event, value) => setPage(value)}
                                shape="rounded"
                                size="small"
                                sx={{
                                    "& .MuiPaginationItem-root": {
                                        color: "text.secondary",
                                        borderRadius: "8px",
                                        fontSize: 12,
                                    },
                                    "& .MuiPaginationItem-root.Mui-selected": {
                                        color: "#FFFFFF",
                                        bgcolor: "primary.dark",
                                    },
                                    "& .MuiPaginationItem-root:hover": {
                                        bgcolor: "action.hover",
                                    },
                                    "& .MuiPaginationItem-previousNext": {
                                        border: "1px solid",
                                        borderColor: "divider",
                                    },
                                    ".dark & .MuiPaginationItem-root": {
                                        color: "#AAB1C0",
                                    },
                                    ".dark & .MuiPaginationItem-root.Mui-selected": {
                                        color: "#FFFFFF",
                                        bgcolor: "#303F91",
                                    },
                                    ".dark & .MuiPaginationItem-root:hover": {
                                        bgcolor: "#292D38",
                                    },
                                    ".dark & .MuiPaginationItem-previousNext": {
                                        borderColor: "#303440",
                                    },
                                }}
                            />
                        )}
                    </Stack>
                </>
            )}
        </Box>
    )
}