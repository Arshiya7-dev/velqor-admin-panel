import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

const appointments = [
    {
        time: "10:30",
        initials: "EM",
        patient: "Eilidh MacLeod",
        details: "Patient #48213 · 34 yrs",
        doctor: "Dr. Hana Kobayashi",
        visit: "Follow-up",
        status: "Checked in",
        avatar: "#1D3B73",
        avatarText: "#93C5FD",
        statusColor: "#86EFAC",
        statusBg: "#123D32",
    },
    {
        time: "10:45",
        initials: "TN",
        patient: "Tomasz Nowak",
        details: "Patient #47120 · 52 yrs",
        doctor: "Dr. Arjun Mehta",
        visit: "Cardiology review",
        status: "Waiting",
        avatar: "#1D3B73",
        avatarText: "#93C5FD",
        statusColor: "#93C5FD",
        statusBg: "#172F50",
    },
    {
        time: "11:00",
        initials: "LF",
        patient: "Leila Farahani",
        details: "Patient #50388 · 8 yrs",
        doctor: "Dr. Grace Liu",
        visit: "Vaccination",
        status: "Waiting",
        avatar: "#713F12",
        avatarText: "#FDBA74",
        statusColor: "#93C5FD",
        statusBg: "#172F50",
    },
    {
        time: "11:15",
        initials: "NF",
        patient: "Noah Fischer",
        details: "Patient #44901 · 41 yrs",
        doctor: "Dr. Hana Kobayashi",
        visit: "Telehealth",
        status: "Scheduled",
        avatar: "#14532D",
        avatarText: "#86EFAC",
        statusColor: "#CBD5E1",
        statusBg: "#374151",
    },
    {
        time: "11:30",
        initials: "MK",
        patient: "Marta Kowalczyk",
        details: "Patient #39877 · 67 yrs",
        doctor: "Dr. Rafael Duarte",
        visit: "Physiotherapy",
        status: "Running late",
        avatar: "#7F1D1D",
        avatarText: "#FCA5A5",
        statusColor: "#FDBA74",
        statusBg: "#713F12",
    },
    {
        time: "11:45",
        initials: "AB",
        patient: "Aaliyah Brooks",
        details: "Patient #51002 · 29 yrs",
        doctor: "Dr. Chloé Martin",
        visit: "Dermatology",
        status: "Scheduled",
        avatar: "#1D3B73",
        avatarText: "#93C5FD",
        statusColor: "#CBD5E1",
        statusBg: "#374151",
    },
];

const doctors = [
    {
        initials: "HK",
        name: "Dr. Hana Kobayashi",
        details: "General practice · Room 3",
        slots: "3 slots",
        avatar: "#1D3B73",
        online: true,
        badgeBg: "#DCFCE7",
        badgeColor: "#15803D",
    },
    {
        initials: "AM",
        name: "Dr. Arjun Mehta",
        details: "Cardiology · Room 7",
        slots: "1 slot",
        avatar: "#1D3B73",
        online: true,
        badgeBg: "#FFEDD5",
        badgeColor: "#C2410C",
    },
    {
        initials: "GL",
        name: "Dr. Grace Liu",
        details: "Paediatrics · Room 2",
        slots: "4 slots",
        avatar: "#9A4D12",
        online: true,
        badgeBg: "#DCFCE7",
        badgeColor: "#15803D",
    },
    {
        initials: "RD",
        name: "Dr. Rafael Duarte",
        details: "Physiotherapy · Gym",
        slots: "Fully booked",
        avatar: "#166534",
        online: false,
        badgeBg: "#FEE2E2",
        badgeColor: "#B91C1C",
    },
    {
        initials: "CM",
        name: "Dr. Chloé Martin",
        details: "Dermatology · Room 5",
        slots: "2 slots",
        avatar: "#991B1B",
        online: false,
        badgeBg: "#DCFCE7",
        badgeColor: "#15803D",
    },
];

const appointmentStatusStyles = {
    "Checked in": {
        lightBg: "#DCFCE7",
        lightColor: "#15803D",
    },
    Waiting: {
        lightBg: "#DBEAFE",
        lightColor: "#1D4ED8",
    },
    Scheduled: {
        lightBg: "#F1F5F9",
        lightColor: "#475569",
    },
    "Running late": {
        lightBg: "#FFEDD5",
        lightColor: "#C2410C",
    },
};

function AppointmentStatus({ appointment }) {
    const statusStyle = appointmentStatusStyles[appointment.status];

    return (
        <Box
            sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.8,
                px: 1.3,
                py: 0.8,
                borderRadius: 5,
                backgroundColor: statusStyle.lightBg,
                whiteSpace: "nowrap",
                ".dark &": {
                    backgroundColor: appointment.statusBg,
                },
            }}
        >
            <Box
                sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: statusStyle.lightColor,
                    flexShrink: 0,
                    ".dark &": {
                        backgroundColor: appointment.statusColor,
                    },
                }}
            />

            <Typography
                sx={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: statusStyle.lightColor,
                    ".dark &": {
                        color: appointment.statusColor,
                    },
                }}
            >
                {appointment.status}
            </Typography>
        </Box>
    );
}

function DoctorRow({ doctor }) {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.8,
                minHeight: 76,
            }}
        >
            <Box
                sx={{
                    position: "relative",
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    backgroundColor: doctor.avatar,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                }}
            >
                <Typography
                    sx={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: "#FFFFFF",
                    }}
                >
                    {doctor.initials}
                </Typography>

                {doctor.online && (
                    <Box
                        sx={{
                            position: "absolute",
                            width: 11,
                            height: 11,
                            borderRadius: "50%",
                            backgroundColor: "#22C55E",
                            border: "2px solid",
                            borderColor: "background.paper",
                            bottom: 0,
                            right: 0,
                            ".dark &": {
                                borderColor: "#292D38",
                            },
                        }}
                    />
                )}
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                    sx={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "text.primary",
                    }}
                >
                    {doctor.name}
                </Typography>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: "text.secondary",
                    }}
                >
                    {doctor.details}
                </Typography>
            </Box>

            <Box
                sx={{
                    px: 1.5,
                    py: 0.9,
                    borderRadius: 5,
                    backgroundColor: doctor.badgeBg,
                    flexShrink: 0,
                }}
            >
                <Typography
                    sx={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: doctor.badgeColor,
                        whiteSpace: "nowrap",
                    }}
                >
                    {doctor.slots}
                </Typography>
            </Box>
        </Box>
    );
}

function TodayAppointments() {
    return (
        <Box
            sx={{
                minWidth: 0,
                height: "100%",
                p: 3,
                borderRadius: 4,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                overflow: "hidden",
                ".dark &": {
                    bgcolor: "#171A22",
                    borderColor: "#292D38",
                },
            }}
        >
            <Typography
                sx={{
                    fontSize: 21,
                    fontWeight: 700,
                    color: "text.primary",
                }}
            >
                Today’s appointments
            </Typography>

            <Typography
                sx={{
                    mt: 0.6,
                    fontSize: 14,
                    color: "text.secondary",
                }}
            >
                Next six patients across all rooms
            </Typography>

            <Divider
                sx={{
                    my: 2.5,
                    borderColor: "divider",
                }}
            />

            <TableContainer sx={{ overflowX: "auto" }}>
                <Table
                    size="small"
                    aria-label="Today's appointments"
                    sx={{
                        minWidth: 590,
                        borderCollapse: "separate",
                        borderSpacing: 0,
                        "& .MuiTableCell-root": {
                            borderBottom: "1px solid",
                            borderColor: "divider",
                            px: 1.2,
                            py: 2,
                        },
                    }}
                >
                    <TableHead>
                        <TableRow>
                            {["Time", "Patient", "Doctor", "Visit", "Status"].map(
                                (heading) => (
                                    <TableCell
                                        key={heading}
                                        sx={{
                                            color: "text.secondary",
                                            fontSize: 12,
                                            fontWeight: 700,
                                            whiteSpace: "nowrap",
                                            bgcolor: "action.hover",
                                        }}
                                    >
                                        {heading}
                                    </TableCell>
                                )
                            )}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {appointments.map((appointment) => (
                            <TableRow
                                key={appointment.time}
                                sx={{
                                    "&:last-child .MuiTableCell-root": {
                                        borderBottom: 0,
                                    },
                                    "&:hover": {
                                        bgcolor: "action.hover",
                                    },
                                }}
                            >
                                <TableCell>
                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            fontWeight: 600,
                                            color: "text.secondary",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {appointment.time}
                                    </Typography>
                                </TableCell>

                                <TableCell>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 34,
                                                height: 34,
                                                borderRadius: "50%",
                                                backgroundColor: appointment.avatar,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    color: appointment.avatarText,
                                                }}
                                            >
                                                {appointment.initials}
                                            </Typography>
                                        </Box>

                                        <Box sx={{ minWidth: 0 }}>
                                            <Typography
                                                sx={{
                                                    fontSize: 13,
                                                    fontWeight: 700,
                                                    color: "text.primary",
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                {appointment.patient}
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    mt: 0.3,
                                                    fontSize: 11,
                                                    color: "text.secondary",
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                {appointment.details}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </TableCell>

                                <TableCell>
                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            color: "text.secondary",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {appointment.doctor}
                                    </Typography>
                                </TableCell>

                                <TableCell>
                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            color: "text.secondary",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {appointment.visit}
                                    </Typography>
                                </TableCell>

                                <TableCell>
                                    <AppointmentStatus appointment={appointment} />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

function DoctorsOnDuty() {
    return (
        <Box
            sx={{
                minWidth: 0,
                height: "100%",
                p: 3,
                borderRadius: 4,
                bgcolor: "background.paper",
                backgroundImage:
                    "radial-gradient(ellipse at top right, rgba(217, 119, 6, 0.10) 0%, transparent 70%)",
                border: "1px solid",
                borderColor: "divider",
                ".dark &": {
                    bgcolor: "#171A22",
                    backgroundImage:
                        "radial-gradient(ellipse at top right, rgba(217, 119, 6, 0.13) 0%, rgba(217, 119, 6, 0.05) 35%, transparent 70%)",
                    borderColor: "#292D38",
                },
            }}
        >
            <Typography
                sx={{
                    fontSize: 21,
                    fontWeight: 700,
                    color: "text.primary",
                }}
            >
                Doctors on duty
            </Typography>

            <Typography
                sx={{
                    mt: 0.6,
                    fontSize: 14,
                    color: "text.secondary",
                }}
            >
                Free slots remaining today
            </Typography>

            <Divider
                sx={{
                    my: 2.5,
                    borderColor: "divider",
                }}
            />

            <Box>
                {doctors.map((doctor) => (
                    <DoctorRow key={doctor.initials} doctor={doctor} />
                ))}
            </Box>
        </Box>
    )
}

export default function ClinicOverview() {
    return (
        <Box
            sx={{
                mt: 3,
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    lg: "repeat(2, minmax(0, 1fr))",
                },
                gap: 3,
                alignItems: "stretch",
            }}
        >
            <TodayAppointments />
            <DoctorsOnDuty />
        </Box>
    )
}
