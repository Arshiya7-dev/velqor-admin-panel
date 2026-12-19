import PageHeader from "@/components/dashboard/PageHeader";
import LogisticsStats from "@/components/dashboard/logistics/LogisticsStats";
import LogisticsOverview from "@/components/dashboard/logistics/LogisticsOverview";
import Shipments from "@/components/dashboard/logistics/Shipments";
import MonthlyVolume from "@/components/dashboard/logistics/MonthlyVolume";

export default function LogisticsPage() {
    return (
        <>
            <PageHeader
                title="Logistics"
                description="Marlow Freight Co. · European network · live"
                actions="logistics"
            />

            <LogisticsStats />

            <LogisticsOverview />

            <Shipments />

            <MonthlyVolume />
        </>
    );
}
