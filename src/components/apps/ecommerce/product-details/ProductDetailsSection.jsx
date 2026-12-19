'use client'

import { useEffect, useMemo, useState } from "react";
import useProductsStore from "@/stores/useProductsStore";
import PageHeader from "@/components/dashboard/PageHeader";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FlashOnOutlinedIcon from "@mui/icons-material/FlashOnOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

const PRODUCT_SKU = "KV-AU-1042";

const productColors = [
    { name: "Blue", hex: "#526B9A" },
    { name: "Black", hex: "#202124" },
    { name: "White", hex: "#F1F5F9" },
    { name: "Green", hex: "#3B8F68" },
];

const features = [
    "40-hour battery life",
    "Bluetooth 5.3 multipoint",
    "Adaptive ANC with 3 modes",
    "USB-C fast charge, 10 min = 5 h",
];

const cardSx = {
    bgcolor: "background.paper",
    border: "1px solid",
    borderColor: "divider",
    borderRadius: "24px",
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    ".dark &": {
        bgcolor: "#171A22",
        borderColor: "#292D38",
    },
};

const imageFrameSx = {
    bgcolor: "#F1F5F9",
    ".dark &": {
        bgcolor: "#20242E",
    },
};

const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(Number(price || 0));

export default function ProductDetailsSection() {
    const {products, loading, error, fetchProducts,} = useProductsStore();

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState("Blue");
    const [quantity, setQuantity] = useState(1);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    useEffect(() => {
        if (!products.length) {
            fetchProducts();
        }
    }, [products.length, fetchProducts]);

    const product = useMemo(
        () => products.find((item) => item.sku === PRODUCT_SKU),
        [products]
    );

    const galleryImages = useMemo(() => {
        if (!product) return [];

        return [
            product.image,
            ...(Array.isArray(product.images) ? product.images : []),
        ].filter(Boolean);
    }, [product]);

    const showMessage = (message, severity = "success") => {
        setSnackbar({
            open: true,
            message,
            severity,
        });
    };

    const handlePreview = () => {
        showMessage("Store preview is currently under development.", "info");
    };

    const handleDuplicate = () => {
        showMessage("Product duplication is currently under development.", "info");
    };

    const handleEdit = () => {
        showMessage("Product editing is currently under development.", "info");
    };

    const handleAddToCart = () => {
        showMessage("Product added to cart successfully.");
    };

    const handleBuyNow = () => {
        showMessage("Checkout is currently under development.", "info");
    };

    const handlePreviousImage = () => {
        setSelectedImage((current) =>
            current === 0 ? galleryImages.length - 1 : current - 1
        );
    };

    const handleNextImage = () => {
        setSelectedImage((current) =>
            current === galleryImages.length - 1 ? 0 : current + 1
        );
    };

    const handleQuantityChange = (amount) => {
        setQuantity((current) =>
            Math.min(
                Math.max(current + amount, 1),
                Number(product?.stock || 1)
            )
        );
    };

    if (loading && !products.length) {
        return (
            <Box
                sx={{
                    minHeight: 450,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (error && !product) {
        return (
            <Box sx={{ pt: 3 }}>
                <PageHeader
                    title="Product Details"
                    description="View and manage your product information."
                    actions="product-details"
                    breadcrumbItems={["Apps", "eCommerce", "Product Details"]}
                    onPreview={handlePreview}
                    onDuplicate={handleDuplicate}
                    onEdit={handleEdit}
                />

                <Alert severity="error" sx={{ mt: 3 }}>
                    {error}
                </Alert>
            </Box>
        );
    }

    if (!product) {
        return (
            <Box sx={{ pt: 3 }}>
                <PageHeader
                    title="Product Details"
                    description="View and manage your product information."
                    actions="product-details"
                    breadcrumbItems={["Apps", "eCommerce", "Product Details"]}
                    onPreview={handlePreview}
                    onDuplicate={handleDuplicate}
                    onEdit={handleEdit}
                />

                <Alert severity="warning" sx={{ mt: 3 }}>
                    Product not found.
                </Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ pb: 5 }}>
            <PageHeader
                title="Product Details"
                description="View and manage your product information."
                actions="product-details"
                breadcrumbItems={["Apps", "eCommerce", "Product Details"]}
                onPreview={handlePreview}
                onDuplicate={handleDuplicate}
                onEdit={handleEdit}
            />

            <Box
                sx={{
                    mt: 3.75,
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        lg: "minmax(0, 1fr) minmax(0, 1fr)",
                    },
                    gap: 3,
                    alignItems: "stretch",
                }}
            >
                <Box
                    sx={{
                        ...cardSx,
                        p: { xs: 2, sm: 3 },
                    }}
                >
                    <Box
                        sx={{
                            position: "relative",
                            width: "100%",
                            aspectRatio: "1 / 1",
                            borderRadius: "18px",
                            ...imageFrameSx,
                            overflow: "hidden",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        {galleryImages.length > 0 && (
                            <Box
                                component="img"
                                src={galleryImages[selectedImage]}
                                alt={product.name}
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "contain",
                                    p: { xs: 2, sm: 3 },
                                }}
                            />
                        )}

                        {galleryImages.length > 1 && (
                            <>
                                <IconButton
                                    onClick={handlePreviousImage}
                                    sx={{
                                        position: "absolute",
                                        left: 16,
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        width: 44,
                                        height: 44,
                                        bgcolor: "#FFFFFF",
                                        color: "#334155",
                                        boxShadow: 1,
                                        "&:hover": {
                                            bgcolor: "#E2E8F0",
                                        },
                                        ".dark &": {
                                            bgcolor: "#303542",
                                            color: "#FFFFFF",
                                            "&:hover": {
                                                bgcolor: "#414858",
                                            },
                                        },
                                    }}
                                >
                                    <ArrowBackIosNewRoundedIcon fontSize="small" />
                                </IconButton>

                                <IconButton
                                    onClick={handleNextImage}
                                    sx={{
                                        position: "absolute",
                                        right: 16,
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        width: 44,
                                        height: 44,
                                        bgcolor: "#FFFFFF",
                                        color: "#334155",
                                        boxShadow: 1,
                                        "&:hover": {
                                            bgcolor: "#E2E8F0",
                                        },
                                        ".dark &": {
                                            bgcolor: "#303542",
                                            color: "#FFFFFF",
                                            "&:hover": {
                                                bgcolor: "#414858",
                                            },
                                        },
                                    }}
                                >
                                    <ArrowForwardIosRoundedIcon fontSize="small" />
                                </IconButton>
                            </>
                        )}
                    </Box>

                    <Stack
                        direction="row"
                        spacing={2}
                        sx={{
                            mt: 3,
                            justifyContent: "center",
                            flexWrap: "wrap",
                            gap: 1.5,
                        }}
                    >
                        {galleryImages.map((image, index) => (
                            <Box
                                key={`${image}-${index}`}
                                onClick={() => setSelectedImage(index)}
                                sx={{
                                    width: { xs: 66, sm: 82 },
                                    height: { xs: 66, sm: 82 },
                                    flexShrink: 0,
                                    borderRadius: "14px",
                                    overflow: "hidden",
                                    cursor: "pointer",
                                    border:
                                        selectedImage === index
                                            ? "2px solid #8B5CF6"
                                            : "1px solid",
                                    borderColor:
                                        selectedImage === index
                                            ? "#8B5CF6"
                                            : "divider",
                                    ...imageFrameSx,
                                    p: 0.5,
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                        borderColor: "#8B5CF6",
                                    },
                                }}
                            >
                                <Box
                                    component="img"
                                    src={image}
                                    alt={`${product.name} view ${index + 1}`}
                                    sx={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "contain",
                                    }}
                                />
                            </Box>
                        ))}
                    </Stack>
                </Box>

                <Box
                    sx={{
                        ...cardSx,
                        p: { xs: 2.5, sm: 3.5, xl: 4 },
                    }}
                >
                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 1.5,
                        }}
                    >
                        <Box
                            sx={{
                                px: 2,
                                py: 0.9,
                                borderRadius: "9px",
                                bgcolor: "rgba(59,130,246,0.12)",
                                color: "primary.main",
                                fontSize: 14,
                                fontWeight: 700,
                                ".dark &": {
                                    bgcolor: "rgba(59,130,246,0.15)",
                                    color: "#60A5FA",
                                },
                            }}
                        >
                            {product.category || "Audio"}
                        </Box>

                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                                alignItems: "center",
                                px: 1.8,
                                py: 0.9,
                                borderRadius: "9px",
                                bgcolor: "success.light",
                                ".dark &": {
                                    bgcolor: "rgba(34,197,94,0.12)",
                                },
                            }}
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
                                sx={{
                                    color: "success.dark",
                                    fontSize: 13,
                                    fontWeight: 700,
                                    ".dark &": {
                                        color: "#4ADE80",
                                    },
                                }}
                            >
                                In stock · {product.stock}
                            </Typography>
                        </Stack>
                    </Stack>

                    <Typography
                        sx={{
                            mt: 3,
                            color: "text.primary",
                            fontSize: {
                                xs: 25,
                                sm: 29,
                                xl: 32,
                            },
                            lineHeight: 1.3,
                            fontWeight: 800,
                            letterSpacing: "-0.7px",
                        }}
                    >
                        {product.name}
                    </Typography>

                    <Stack
                        direction="row"
                        sx={{
                            mt: 2,
                            alignItems: "center",
                            flexWrap: "wrap",
                            columnGap: 1.2,
                            rowGap: 1,
                        }}
                    >
                        <Stack direction="row" spacing={0.15}>
                            {Array.from({ length: 5 }).map((_, index) => (
                                <StarRoundedIcon
                                    key={index}
                                    sx={{
                                        fontSize: 21,
                                        color: "#FBBF24",
                                    }}
                                />
                            ))}
                        </Stack>

                        <Typography
                            sx={{
                                color: "text.primary",
                                fontSize: 14,
                                fontWeight: 700,
                            }}
                        >
                            {product.rating || "4.7"}
                        </Typography>

                        <Typography
                            sx={{
                                color: "primary.main",
                                fontSize: 14,
                                fontWeight: 600,
                            }}
                        >
                            1,268 Reviews
                        </Typography>

                        <Typography
                            sx={{
                                color: "text.secondary",
                                fontSize: 14,
                            }}
                        >
                            {Number(product.sold || 3420).toLocaleString("en-US")} sold
                        </Typography>
                    </Stack>

                    <Stack
                        direction="row"
                        sx={{
                            mt: 3,
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 1.8,
                        }}
                    >
                        <Typography
                            sx={{
                                color: "text.primary",
                                fontSize: {
                                    xs: 29,
                                    sm: 34,
                                },
                                fontWeight: 800,
                                letterSpacing: "-0.8px",
                            }}
                        >
                            {formatPrice(product.price)}
                        </Typography>

                        <Typography
                            sx={{
                                color: "text.disabled",
                                fontSize: 17,
                                textDecoration: "line-through",
                                fontWeight: 500,
                            }}
                        >
                            $299.00
                        </Typography>

                        <Box
                            sx={{
                                px: 1.5,
                                py: 0.7,
                                borderRadius: "8px",
                                bgcolor: "#FACC15",
                                color: "#242018",
                                fontSize: 12,
                                fontWeight: 800,
                            }}
                        >
                            Save 17%
                        </Box>
                    </Stack>

                    <Typography
                        sx={{
                            mt: 2.5,
                            color: "text.secondary",
                            fontSize: 14,
                            lineHeight: 1.95,
                            fontWeight: 400,
                        }}
                    >
                        Adaptive noise-cancelling over-ear headphones with a
                        40-hour battery, multipoint Bluetooth 5.3 and
                        memory-foam ear cushions. Custom 40 mm drivers are
                        tuned for a warm, detailed sound on calls and music
                        alike.
                    </Typography>

                    <Divider
                        sx={{
                            my: 3,
                            borderColor: "divider",
                        }}
                    />

                    <Box>
                        <Typography
                            sx={{
                                color: "text.primary",
                                fontSize: 15,
                                fontWeight: 700,
                                mb: 2,
                            }}
                        >
                            Available colors
                            <Typography
                                component="span"
                                sx={{
                                    ml: 1,
                                    color: "text.secondary",
                                    fontSize: 13,
                                    fontWeight: 400,
                                }}
                            >
                                · {selectedColor}
                            </Typography>
                        </Typography>

                        <Stack direction="row" spacing={2.2}>
                            {productColors.map((color) => {
                                const isSelected =
                                    selectedColor === color.name;

                                return (
                                    <Box
                                        key={color.name}
                                        onClick={() =>
                                            setSelectedColor(color.name)
                                        }
                                        title={color.name}
                                        aria-label={`Select ${color.name} color`}
                                        sx={{
                                            width: 35,
                                            height: 35,
                                            borderRadius: "50%",
                                            bgcolor: color.hex,
                                            cursor: "pointer",
                                            border: isSelected
                                                ? "2px solid #A78BFA"
                                                : "2px solid",
                                            borderColor: isSelected
                                                ? "#A78BFA"
                                                : "divider",
                                            outline: isSelected
                                                ? "2px solid #A78BFA"
                                                : "none",
                                            outlineOffset: 3,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                transform: "scale(1.1)",
                                            },
                                        }}
                                    >
                                        {isSelected && (
                                            <CheckRoundedIcon
                                                sx={{
                                                    fontSize: 19,
                                                    color:
                                                        color.name === "White"
                                                            ? "#20242E"
                                                            : "#FFFFFF",
                                                }}
                                            />
                                        )}
                                    </Box>
                                );
                            })}
                        </Stack>
                    </Box>

                    <Box
                        sx={{
                            mt: 3.5,
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, minmax(0, 1fr))",
                            },
                            columnGap: 3,
                            rowGap: 2.5,
                        }}
                    >
                        {features.map((feature) => (
                            <Stack
                                key={feature}
                                direction="row"
                                spacing={1.2}
                                sx={{
                                    alignItems: "flex-start",
                                    minWidth: 0,
                                }}
                            >
                                <CheckRoundedIcon
                                    sx={{
                                        color: "success.main",
                                        fontSize: 20,
                                        flexShrink: 0,
                                        mt: "1px",
                                    }}
                                />

                                <Typography
                                    sx={{
                                        color: "text.secondary",
                                        fontSize: 13,
                                        lineHeight: 1.65,
                                        fontWeight: 500,
                                    }}
                                >
                                    {feature}
                                </Typography>
                            </Stack>
                        ))}
                    </Box>

                    <Stack
                        direction={{
                            xs: "column",
                            md: "row",
                        }}
                        sx={{
                            mt: "auto",
                            pt: 4,
                            pb: 1,
                            alignItems: {
                                xs: "stretch",
                                md: "center",
                            },
                            gap: 2,
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: "12px",
                                px: 1,
                                py: 0.6,
                                minWidth: {
                                    xs: "100%",
                                    md: 145,
                                },
                                height: 52,
                            }}
                        >
                            <IconButton
                                onClick={() => handleQuantityChange(-1)}
                                disabled={quantity <= 1}
                                sx={{
                                    color: "text.primary",
                                    width: 38,
                                    height: 38,
                                }}
                            >
                                <RemoveRoundedIcon />
                            </IconButton>

                            <Typography
                                sx={{
                                    color: "text.primary",
                                    fontSize: 16,
                                    fontWeight: 700,
                                    minWidth: 24,
                                    textAlign: "center",
                                }}
                            >
                                {quantity}
                            </Typography>

                            <IconButton
                                onClick={() => handleQuantityChange(1)}
                                disabled={quantity >= Number(product.stock || 1)}
                                sx={{
                                    color: "text.primary",
                                    width: 38,
                                    height: 38,
                                }}
                            >
                                <AddRoundedIcon />
                            </IconButton>
                        </Box>

                        <Stack
                            direction="row"
                            sx={{
                                flex: 1,
                                gap: 1.5,
                                minWidth: 0,
                            }}
                        >
                            <Button
                                onClick={handleAddToCart}
                                startIcon={<ShoppingCartOutlinedIcon />}
                                sx={{
                                    flex: 1,
                                    minWidth: 0,
                                    height: 52,
                                    px: 1.5,
                                    borderRadius: "12px",
                                    bgcolor: "#8B5CF6",
                                    color: "#FFFFFF",
                                    fontSize: 13,
                                    fontWeight: 700,
                                    textTransform: "none",
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        bgcolor: "#7C3AED",
                                    },
                                }}
                            >
                                Add to Cart
                            </Button>

                            <Button
                                onClick={handleBuyNow}
                                startIcon={<FlashOnOutlinedIcon />}
                                sx={{
                                    flex: 1,
                                    minWidth: 0,
                                    height: 52,
                                    px: 1.5,
                                    borderRadius: "12px",
                                    bgcolor: "#FACC15",
                                    color: "#202124",
                                    fontSize: 13,
                                    fontWeight: 800,
                                    textTransform: "none",
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        bgcolor: "#EAB308",
                                    },
                                }}
                            >
                                Buy Now
                            </Button>
                        </Stack>
                    </Stack>
                </Box>
            </Box>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3500}
                onClose={() =>
                    setSnackbar((current) => ({
                        ...current,
                        open: false,
                    }))
                }
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
            >
                <Alert
                    onClose={() =>
                        setSnackbar((current) => ({
                            ...current,
                            open: false,
                        }))
                    }
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    )
}
