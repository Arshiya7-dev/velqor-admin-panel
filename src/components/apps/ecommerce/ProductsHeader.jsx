import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";

const outlinedButtonSx = {
    color: "text.primary",
    borderColor: "divider",
    "&:hover": {
        borderColor: "text.secondary",
        bgcolor: "action.hover",
    },
}

export default function ProductsHeader() {
    return (
        <Box sx={{ pt: 3, mb: 3 }}>
            <Breadcrumbs
                separator={<NavigateNextIcon fontSize="small" />}
                sx={{ mb: 3 }}
            >
                <Typography variant="body2" color="text.secondary">
                    Apps
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    eCommerce
                </Typography>

                <Typography
                    variant="body2"
                    color="text.primary"
                    fontWeight={600}
                >
                    Products
                </Typography>
            </Breadcrumbs>

            <Stack
                direction={{ xs: "column", lg: "row" }}
                sx={{
                    justifyContent: "space-between",
                    alignItems: { xs: "stretch", lg: "center" },
                    gap: 2,
                }}
            >
                <Typography
                    sx={{
                        fontSize: 40,
                        fontWeight: 700,
                        letterSpacing: "-1px",
                        color: "text.primary",
                    }}
                >
                    Products
                </Typography>

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    sx={{ alignItems: { xs: "stretch", sm: "center" } }}
                >
                    <Button
                        variant="outlined"
                        color="inherit"
                        startIcon={<FileUploadOutlinedIcon />}
                        sx={outlinedButtonSx}
                    >
                        Import
                    </Button>

                    <Button
                        variant="outlined"
                        color="inherit"
                        startIcon={<FileDownloadOutlinedIcon />}
                        sx={outlinedButtonSx}
                    >
                        Export
                    </Button>

                    <Button
                        variant="contained"
                        startIcon={<AddOutlinedIcon />}
                    >
                        Add product
                    </Button>
                </Stack>
            </Stack>
        </Box>
    )
}
