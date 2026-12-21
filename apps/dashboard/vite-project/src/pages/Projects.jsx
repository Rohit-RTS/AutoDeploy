import { useState } from "react";
import { Plus } from "lucide-react";



import ProjectCard from "../components/ProjectCard";

import ProjectFilters from "../components/PorjectFilters";
 

import { projects } from "../data/projectsData";

export default function Projects() {
  const [search, setSearch] = useState("");
  const [framework, setFramework] = useState("All");
  const [status, setStatus] = useState("All");

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase());

    const matchesFramework =
      framework === "All" || project.framework === framework;

    const matchesStatus =
      status === "All" || project.status === status;

    return matchesSearch && matchesFramework && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50">

   

      <main className="px-8 py-9">

        {/* Page heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="mb-2 text-xs font-semibold tracking-wider text-slate-400">
              WORKSPACE
            </p>

            <h1 className="text-3xl font-bold text-slate-900">
              Projects
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your repositories and deployment configurations.
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
            <Plus size={19} />
            Add project
          </button>

        </div>

        {/* Search and filters */}
        <ProjectFilters
          search={search}
          setSearch={setSearch}
          framework={framework}
          setFramework={setFramework}
          status={status}
          setStatus={setStatus}
          total={filteredProjects.length}
        />

        {/* Project cards */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
            <h3 className="font-semibold text-slate-700">
              No projects found
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Try changing your search or filters.
            </p>
          </div>
        )}

        {/* Sample data notice */}
        <div className="mt-5 flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-4 text-sm text-slate-500">
          <span className="text-slate-400">ⓘ</span>
          Sample project data for the AutoDeploy interface preview.
          Connect a server and repository to configure real projects.
        </div>

      </main>
    </div>
  );
}