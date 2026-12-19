import PageHeader from "@/components/dashboard/PageHeader";
import ProjectOpsStats from "@/components/dashboard/project-ops/ProjectOpsStats";
import ProjectOpsOverview from "@/components/dashboard/project-ops/ProjectOpsOverview";
import ProjectOpsDetails from "@/components/dashboard/project-ops/ProjectOpsDetails";

export default function ProjectOpsPage() {
    return (
        <>
            <PageHeader
                title="Project Ops"
                description="Sprint 42 · Billing revamp · Nov 12 – Nov 25"
                actions="project-ops"
            />

            <ProjectOpsStats />

            <ProjectOpsOverview />

            <ProjectOpsDetails />
        </>
    );
}
