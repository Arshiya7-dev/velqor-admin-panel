import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

const payrollSteps = [
    { step: "Step 1", title: "Timesheets locked", completed: true },
    { step: "Step 2", title: "Gross pay calculated", completed: true },
    { step: "Step 3", title: "Manager approval", active: true },
    { step: "Step 4", title: "Bank transfer" },
];

const leaveRequests = [
    {
        initials: "SL",
        name: "Sofia Lindqvist",
        type: "Annual leave",
        date: "Dec 22 – Jan 2 · 8 days",
        color: "#17405B",
        textColor: "#A5D5F5",
    },
    {
        initials: "DM",
        name: "Daniel Mensah",
        type: "Sick leave",
        date: "Nov 21 · 1 day",
        color: "#49351D",
        textColor: "#F0C77B",
    },
    {
        initials: "KW",
        name: "Kenji Watanabe",
        type: "Parental leave",
        date: "Jan 5 – Apr 3",
        color: "#153B35",
        textColor: "#82DCC1",
    },
    {
        initials: "GL",
        name: "Grace Liu",
        type: "Annual leave",
        date: "Dec 1 – Dec 3 · 3 days",
        color: "#202F59",
        textColor: "#A5BFFF",
    },
];

function CardControls() {
    return (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <IconButton
                size="small"
                sx={{ color: "text.disabled" }}
                aria-label="Drag card"
            >
                <DragIndicatorIcon fontSize="small" />
            </IconButton>

            <IconButton
                size="small"
                sx={{ color: "text.disabled" }}
                aria-label="Resize card"
            >
                <SwapHorizIcon fontSize="small" />
            </IconButton>
        </Stack>
    );
}

function PayrollRun() {
    const financialDetails = [
        { label: "Gross pay", value: "$1,418,250.00" },
        { label: "Employer taxes", value: "$108,496.13" },
        { label: "Benefits", value: "$64,812.40" },
        {
            label: "Approvals",
            value: "5 of 7 managers approved · waiting for Sales and Operations",
        },
    ];

    return (
        <Box
            component="section"
            sx={{
                minWidth: 0,
                minHeight: 390,
                height: "100%",
                p: 3,
                borderRadius: "26px",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                color: "text.primary",
                display: "flex",
                flexDirection: "column",
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.045)",
                },
            }}
        >
            <Stack
                direction="row"
                sx={{
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 3,
                }}
            >
                <Box>
                    <Typography fontSize={19} fontWeight={700} color="text.primary">
                        November payroll run
                    </Typography>

                    <Typography
                        fontSize={14}
                        color="text.secondary"
                        mt={0.5}
                    >
                        Pay date Friday, November 28 · 248 employees
                    </Typography>
                </Box>

                <CardControls />
            </Stack>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                    gap: 1.2,
                    mb: 3,
                }}
            >
                {payrollSteps.map((step) => (
                    <Box key={step.step} sx={{ minWidth: 0 }}>
                        <Box
                            sx={{
                                height: 3,
                                bgcolor:
                                    step.completed || step.active
                                        ? "primary.main"
                                        : "divider",
                                mb: 1.5,
                            }}
                        />

                        <Typography
                            fontSize={13}
                            fontWeight={step.active ? 700 : 500}
                            color={step.active ? "primary.main" : "text.secondary"}
                        >
                            {step.step}
                        </Typography>

                        <Typography
                            fontSize={14}
                            fontWeight={500}
                            color={step.active ? "primary.main" : "text.primary"}
                            sx={{ mt: 1, lineHeight: 1.6 }}
                        >
                            {step.title}
                        </Typography>
                    </Box>
                ))}
            </Box>

            <Stack spacing={2} sx={{ mb: 3 }}>
                {financialDetails.map((item) => (
                    <Stack
                        key={item.label}
                        direction="row"
                        sx={{
                            alignItems: "flex-start",
                            gap: 2,
                        }}
                    >
                        <Typography
                            fontSize={14}
                            color="text.secondary"
                            sx={{
                                width: 148,
                                flexShrink: 0,
                            }}
                        >
                            {item.label}
                        </Typography>

                        <Typography
                            fontSize={14}
                            fontWeight={item.label === "Approvals" ? 500 : 600}
                            color="text.primary"
                            sx={{
                                minWidth: 0,
                                lineHeight: 1.7,
                            }}
                        >
                            {item.value}
                        </Typography>
                    </Stack>
                ))}
            </Stack>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{
                    alignItems: { xs: "stretch", sm: "center" },
                    mt: "auto",
                }}
            >
                <Button
                    variant="contained"
                    startIcon={<NotificationsActiveOutlinedIcon />}
                    sx={{
                        borderRadius: "30px",
                        px: 2.5,
                        py: 1,
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                        fontWeight: 600,
                        textTransform: "none",
                        "&:hover": {
                            bgcolor: "primary.dark",
                        },
                    }}
                >
                    Remind approvers
                </Button>

                <Button
                    variant="outlined"
                    startIcon={<ReceiptLongOutlinedIcon />}
                    sx={{
                        borderRadius: "30px",
                        px: 2.5,
                        py: 1,
                        color: "text.primary",
                        borderColor: "divider",
                        textTransform: "none",
                        "&:hover": {
                            borderColor: "text.secondary",
                            bgcolor: "action.hover",
                        },
                    }}
                >
                    View payslips
                </Button>
            </Stack>
        </Box>
    );
}

function LeaveRequests() {
    return (
        <Box
            component="section"
            sx={{
                minWidth: 0,
                minHeight: 390,
                height: "100%",
                borderRadius: "26px",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                overflow: "hidden",
                color: "text.primary",
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "rgba(255,255,255,0.045)",
                },
            }}
        >
            <Stack
                direction="row"
                sx={{
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    p: 3,
                }}
            >
                <Box>
                    <Typography fontSize={19} fontWeight={700} color="text.primary">
                        Leave requests
                    </Typography>

                    <Typography
                        fontSize={14}
                        color="text.secondary"
                        mt={0.5}
                    >
                        4 waiting for your approval
                    </Typography>
                </Box>

                <CardControls />
            </Stack>

            <Box>
                {leaveRequests.map((request) => (
                    <Stack
                        key={request.name}
                        direction="row"
                        sx={{
                            alignItems: "center",
                            gap: 1.5,
                            px: 3,
                            py: 2.1,
                            borderTop: "1px solid",
                            borderColor: "divider",
                        }}
                    >
                        <Avatar
                            sx={{
                                width: 36,
                                height: 36,
                                fontSize: 12,
                                fontWeight: 700,
                                bgcolor: request.color,
                                color: request.textColor,
                            }}
                        >
                            {request.initials}
                        </Avatar>

                        <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography
                                fontSize={14}
                                fontWeight={600}
                                color="text.primary"
                                noWrap
                            >
                                {request.name}
                            </Typography>

                            <Typography
                                fontSize={12}
                                color="text.secondary"
                                noWrap
                                sx={{ mt: 0.4 }}
                            >
                                {request.type} · {request.date}
                            </Typography>
                        </Box>

                        <Button
                            size="small"
                            sx={{
                                minWidth: 0,
                                px: 1.5,
                                borderRadius: "30px",
                                color: "success.dark",
                                bgcolor: "success.light",
                                textTransform: "none",
                                fontSize: 13,
                                fontWeight: 600,
                                "&:hover": {
                                    bgcolor: "success.light",
                                    filter: "brightness(0.96)",
                                },
                                ".dark &": {
                                    color: "#8BD9BE",
                                    bgcolor: "rgba(16,185,129,0.12)",
                                    "&:hover": {
                                        bgcolor: "rgba(16,185,129,0.2)",
                                    },
                                },
                            }}
                        >
                            Approve
                        </Button>
                    </Stack>
                ))}
            </Box>
        </Box>
    )
}

export default function PayrollOverview() {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    lg: "minmax(0, 1.6fr) minmax(320px, 0.8fr)",
                },
                gap: 3,
                mt: 5,
                mb: 3,
                alignItems: "stretch",
            }}
        >
            <PayrollRun />
            <LeaveRequests />
        </Box>
    )
}
