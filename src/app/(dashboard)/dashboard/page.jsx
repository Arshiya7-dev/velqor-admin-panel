import Box from "@mui/material/Box";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PersonRemoveAlt1Icon from "@mui/icons-material/PersonRemoveAlt1";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import MRRTrend from "@/components/dashboard/MRRTrend";
import MRRTarget from "@/components/dashboard/MRRTarget";
import TrialSignups from "@/components/dashboard/TrialSignups";
import InsightsAssistant from "@/components/dashboard/InsightsAssistant";
import UpcomingRenewals from "@/components/dashboard/UpcomingRenewals";
import SubscriptionEvents from "@/components/dashboard/SubscriptionEvents";
import CohortRetention from "@/components/dashboard/CohortRetention";

const stats = [
    {
        title: "Monthly recurring revenue",
        value: "$284,920",
        icon: <AttachMoneyIcon />,
        accent: "#A5B4FC",
        background: "#303F91",
        highlighted: true,
        bars: [35, 40, 45, 50, 56, 61, 65, 69, 73, 78, 82, 88, 100],
        trend: "↗ 4.8%",
        comparison: "vs. $271,870 last month",
    },
    {
        title: "Net new MRR",
        value: "$13,050",
        icon: <TrendingUpIcon />,
        accent: "#35B58B",
        background:
            "linear-gradient(135deg, #121F20 0%, #171A21 100%)",
        bars: [30, 38, 45, 52, 60, 67, 73, 78, 83, 88, 92, 96, 100],
        trend: "↗ 2.0%",
        comparison: "vs. $12,800 last month",
    },
    {
        title: "Customer churn",
        value: "1.9%",
        icon: <PersonRemoveAlt1Icon />,
        accent: "#E9AD35",
        background:
            "linear-gradient(135deg, #242016 0%, #191A20 100%)",
        bars: [100, 94, 88, 82, 76, 70, 65, 59, 53, 47, 42, 36, 30],
        trend: "↘ 0.3 pts",
        comparison: "vs. 2.2% last month",
    },
    {
        title: "Active subscriptions",
        value: "3,482",
        icon: <GroupsOutlinedIcon />,
        accent: "#399ED6",
        background:
            "linear-gradient(135deg, #142432 0%, #171A22 100%)",
        bars: [28, 35, 42, 49, 56, 62, 68, 74, 80, 85, 90, 95, 100],
        trend: "↗ 3.4%",
        comparison: "vs. 3,370 last month",
    },
];

export default function DashboardPage() {
    return (
        <>
            <PageHeader />

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))",
                        xl: "repeat(4, minmax(0, 1fr))",
                    },
                    gap: 3,
                    mt: 4,
                }}
            >
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </Box>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        lg: "minmax(0, 1.6fr) minmax(280px, 1fr)",
                    },
                    gap: 3,
                    mt: 5,
                }}
            >
                <MRRTrend />

                <MRRTarget />
            </Box>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "repeat(2, minmax(0, 1fr))",
                        xl: "repeat(3, minmax(0, 1fr))",
                    },
                    gap: 3,
                    mt: 5,
                }}
            >
                <TrialSignups />

                <InsightsAssistant />

                <UpcomingRenewals />
            </Box>

            <SubscriptionEvents />

            <CohortRetention />
        </>
    );
}
