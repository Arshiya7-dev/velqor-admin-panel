import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ViewKanbanOutlinedIcon from "@mui/icons-material/ViewKanbanOutlined";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";

export default function PageHeader({
    title = "SaaS Revenue",
    description = "Subscription performance for November 2026 · synced 9 minutes ago",
    actions = "saas",
    breadcrumbItems,
    onPreview,
    onDuplicate,
    onEdit,
    onExport,
    onCreateOrder,
}) {
    const isHR = actions === "hr";
    const isClinic = actions === "clinic";
    const isLogistics = actions === "logistics";
    const isProjectOps = actions === "project-ops";
    const isProductDetails = actions === "product-details";
    const isOrders = actions === "orders";

    const breadcrumbs = breadcrumbItems || ["Dashboards", title];

    const outlinedButtonSx = {
        whiteSpace: "nowrap",
        borderColor: "divider",
        color: "text.primary",
        "&:hover": {
            borderColor: "text.secondary",
            bgcolor: "action.hover",
        },
    };

    return (
        <Box sx={{ pt: 3 }}>
            <Breadcrumbs
                separator={<NavigateNextIcon fontSize="small" />}
                sx={{
                    mb: 3,
                    "& .MuiBreadcrumbs-separator": {
                        color: "text.disabled",
                    },
                }}
            >
                {breadcrumbs.map((item, index) => (
                    <Typography
                        key={`${item}-${index}`}
                        variant="body2"
                        color={
                            index === breadcrumbs.length - 1
                                ? "text.primary"
                                : "text.secondary"
                        }
                        fontWeight={
                            index === breadcrumbs.length - 1 ? 600 : 400
                        }
                    >
                        {item}
                    </Typography>
                ))}
            </Breadcrumbs>

            <Stack
                direction={{ xs: "column", lg: "row" }}
                sx={{
                    justifyContent: "space-between",
                    alignItems: { xs: "stretch", lg: "center" },
                    gap: 3,
                }}
            >
                <Stack spacing={1}>
                    <Typography
                        sx={{
                            fontSize: { xs: 30, sm: 36, md: 40 },
                            fontWeight: 700,
                            color: "text.primary",
                            lineHeight: 1.2,
                        }}
                    >
                        {title}
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: { xs: 14, sm: 17, md: 20 },
                            color: "text.secondary",
                        }}
                    >
                        {description}
                    </Typography>
                </Stack>

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={{
                        alignItems: { xs: "stretch", sm: "center" },
                        flexWrap: "wrap",
                    }}
                >
                    {isOrders ? (
                        <>
                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<FileDownloadOutlinedIcon />}
                                onClick={onExport}
                                sx={outlinedButtonSx}
                            >
                                Export
                            </Button>

                            <Button
                                variant="contained"
                                startIcon={<AddOutlinedIcon />}
                                onClick={onCreateOrder}
                                sx={{
                                    whiteSpace: "nowrap",
                                    bgcolor: "#8B5CF6",
                                    boxShadow: "none",
                                    "&:hover": {
                                        bgcolor: "#7C3AED",
                                        boxShadow: "none",
                                    },
                                }}
                            >
                                Create order
                            </Button>
                        </>
                    ) : isProductDetails ? (
                        <>
                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<OpenInNewOutlinedIcon />}
                                onClick={onPreview}
                                sx={outlinedButtonSx}
                            >
                                Preview in store
                            </Button>

                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<ContentCopyOutlinedIcon />}
                                onClick={onDuplicate}
                                sx={outlinedButtonSx}
                            >
                                Duplicate
                            </Button>

                            <Button
                                variant="contained"
                                startIcon={<EditOutlinedIcon />}
                                onClick={onEdit}
                                sx={{
                                    whiteSpace: "nowrap",
                                    bgcolor: "#C4B5FD",
                                    color: "#171A22",
                                    boxShadow: "none",
                                    "&:hover": {
                                        bgcolor: "#A78BFA",
                                        boxShadow: "none",
                                    },
                                }}
                            >
                                Edit product
                            </Button>
                        </>
                    ) : isHR ? (
                        <>
                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<GridViewOutlinedIcon />}
                                sx={outlinedButtonSx}
                            >
                                Reset layout
                            </Button>

                            <Button
                                variant="contained"
                                startIcon={<PersonAddAltOutlinedIcon />}
                            >
                                Add employee
                            </Button>
                        </>
                    ) : isClinic ? (
                        <>
                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<GridViewOutlinedIcon />}
                                sx={outlinedButtonSx}
                            >
                                Reset layout
                            </Button>

                            <Button
                                variant="contained"
                                startIcon={<EventAvailableOutlinedIcon />}
                            >
                                Book appointment
                            </Button>
                        </>
                    ) : isLogistics ? (
                        <>
                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<GridViewOutlinedIcon />}
                                sx={outlinedButtonSx}
                            >
                                Reset layout
                            </Button>

                            <Button
                                variant="contained"
                                startIcon={<LocalShippingOutlinedIcon />}
                            >
                                Schedule pickup
                            </Button>
                        </>
                    ) : isProjectOps ? (
                        <>
                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<GridViewOutlinedIcon />}
                                sx={outlinedButtonSx}
                            >
                                Reset layout
                            </Button>

                            <Button
                                variant="contained"
                                startIcon={<ViewKanbanOutlinedIcon />}
                            >
                                Open board
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<CalendarTodayOutlinedIcon />}
                                sx={outlinedButtonSx}
                            >
                                Last 30 days
                            </Button>

                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<TuneOutlinedIcon />}
                                sx={outlinedButtonSx}
                            >
                                Customize
                            </Button>

                            <Button
                                variant="contained"
                                startIcon={<FileDownloadOutlinedIcon />}
                                onClick={onExport}
                            >
                                Export
                            </Button>
                        </>
                    )}
                </Stack>
            </Stack>
        </Box>
    )
}
