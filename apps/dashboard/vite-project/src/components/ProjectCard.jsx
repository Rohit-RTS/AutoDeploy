import {
  GitBranch,
  ExternalLink,
  MoreHorizontal,
  FileCode,
  CheckCircle2,
  XCircle,
} from "lucide-react";



export default function ProjectCard({ project }) {
  const isSuccess = project.status === "Success";

  const colors = {
    indigo: "bg-indigo-50 text-indigo-700",
    purple: "bg-purple-50 text-purple-700",
    amber: "bg-amber-50 text-amber-700",
    green: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition hover:shadow-md">

      {/* Top section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">

          <div className={`flex h-11 w-11 items-center justify-center rounded-lg text-sm font-semibold ${colors[project.color]}`}>
            {project.initials}
          </div>

          <span
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
              isSuccess
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 size={15} />
            ) : (
              <XCircle size={15} />
            )}
            {project.status}
          </span>

        </div>

        <button className="rounded-md p-1 text-slate-500 hover:bg-slate-100">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Project information */}
      <div className="mt-4">
        <h3 className="font-semibold text-slate-800">
          {project.name}
        </h3>

        <a
          href={`https://github.com/${project.repository}`}
          target="_blank"
          rel="noreferrer"
          className="mt-1 flex items-center gap-2 text-sm text-slate-400 hover:text-indigo-600"
        >
          <GitBranch size={15} />
          {project.repository}
          <ExternalLink size={13} />
        </a>
      </div>

      {/* Framework and branch */}
      <div className="mt-6 grid grid-cols-2 border-y border-slate-100 py-4">

        <div>
          <p className="mb-2 text-xs text-slate-400">Framework</p>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <FileCode size={16} />
            {project.framework}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs text-slate-400">Production branch</p>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <GitBranch size={16} />
            {project.branch}
          </div>
        </div>

      </div>

      {/* Deployment information */}
      <div className="mt-4 flex items-center justify-between">

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span
            className={`h-2 w-2 rounded-full ${
              isSuccess ? "bg-emerald-500" : "bg-red-500"
            }`}
          />

          {isSuccess ? "Last deployed" : "Deployment failed"} ·{" "}
          {project.lastDeployed}
        </div>

        <button className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-indigo-600">
          <ExternalLink size={17} />
        </button>

      </div>
    </div>
  );
}