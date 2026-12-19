import PageHeader from "@/components/dashboard/PageHeader";
import HRStats from "@/components/dashboard/hr-payroll/HRStats";
import PayrollOverview from "@/components/dashboard/hr-payroll/PayrollOverview";
import WorkforceAnalytics from "@/components/dashboard/hr-payroll/WorkforceAnalytics";
import NewHires from "@/components/dashboard/hr-payroll/NewHires";

export default function HRPayrollPage() {
    return (
        <>
            <PageHeader
                title="HR & Payroll"
                description="People overview for November 2026 · 248 employees across 7 teams"
                actions="hr"
            />

            <HRStats />

            <PayrollOverview />

            <WorkforceAnalytics />

            <NewHires />
        </>
    );
}
