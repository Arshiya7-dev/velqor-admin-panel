import PageHeader from "@/components/dashboard/PageHeader";
import ClinicStats from "@/components/dashboard/clinic/ClinicStats";
import ClinicOverview from "@/components/dashboard/clinic/ClinicOverview";
import ClinicAnalytics from "@/components/dashboard/clinic/ClinicAnalytics";

export default function ClinicPage() {
    return (
        <>
            <PageHeader
                title="Clinic"
                description="Riverbend Clinics · Friday, November 21, 2026"
                actions="clinic"
            />

            <ClinicStats />

            <ClinicOverview />

            <ClinicAnalytics />
        </>
    )
}
