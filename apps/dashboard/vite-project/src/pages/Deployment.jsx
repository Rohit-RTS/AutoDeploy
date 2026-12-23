import { useState } from "react";

import DeploymentTable from "../components/DeploymentTable";

import { deployments } from "../data/deploymentsData";

export default function Deployment() {
  const [activeFilter, setActiveFilter] = useState("All statuses");

  // Filter deployments based on selected status
  const filteredDeployments = deployments.filter((deployment) => {
    if (activeFilter === "All statuses") {
      return true;
    }

    return deployment.status === activeFilter;
  });

  // Export deployment records as CSV
  const handleExport = () => {
    const headers = [
      "Deployment ID",
      "Project",
      "Commit",
      "Branch",
      "Environment",
      "Status",
      "Duration",
      "Created",
    ];

    const rows = filteredDeployments.map((deployment) => [
      deployment.id,
      deployment.project,
      deployment.commit,
      deployment.branch,
      deployment.environment,
      deployment.status,
      deployment.duration,
      deployment.created,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "autodeploy-deployments.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Global navigation header */}
      <ProjectsHeader />

      <main className="px-8 py-9">

       

        <DeploymentFilters
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          total={filteredDeployments.length}
        />

        <DeploymentTable deployments={filteredDeployments} />

        {/* Sample data notice */}
        <div className="mt-5 flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-4 text-sm text-slate-500">
          <span className="text-slate-400">ⓘ</span>
          Deployment history shown here is illustrative sample data,
          not live server activity.
        </div>

        {/* Footer */}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-400">
          <span>AutoDeploy · Self-hosted deployment platform</span>

          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Sample data · not connected to hosts
          </span>
        </footer>

      </main>
    </div>
  );
}