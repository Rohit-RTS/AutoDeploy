import { GitBranch } from "lucide-react";
import DeploymentStatus from "./DeploymentStatus";

export default function DeploymentTable({ deployments }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[950px] text-left">

        {/* Table heading */}
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr className="text-xs font-medium text-slate-500">
            <th className="px-4 py-4">Deployment ID</th>
            <th className="px-4 py-4">Project</th>
            <th className="px-4 py-4">Commit</th>
            <th className="px-4 py-4">Branch</th>
            <th className="px-4 py-4">Environment</th>
            <th className="px-4 py-4">Status</th>
            <th className="px-4 py-4">Duration</th>
            <th className="px-4 py-4">Created</th>
          </tr>
        </thead>

        {/* Table body */}
        <tbody className="divide-y divide-slate-100">
          {deployments.map((deployment) => (
            <tr
              key={deployment.id}
              className="text-sm transition hover:bg-slate-50"
            >
              <td className="px-4 py-5 font-mono text-xs text-slate-600">
                {deployment.id}
              </td>

              <td className="px-4 py-5 font-medium text-slate-800">
                {deployment.project}
              </td>

              <td className="px-4 py-5 font-mono text-xs text-slate-500">
                {deployment.commit}
              </td>

              <td className="px-4 py-5">
                <div className="flex items-center gap-2 text-slate-600">
                  <GitBranch size={16} />
                  <span className="text-xs">{deployment.branch}</span>
                </div>
              </td>

              <td className="px-4 py-5 text-slate-600">
                {deployment.environment}
              </td>

              <td className="px-4 py-5">
                <DeploymentStatus status={deployment.status} />
              </td>

              <td className="px-4 py-5 font-mono text-xs text-slate-600">
                {deployment.duration}
              </td>

              <td className="px-4 py-5 text-slate-500">
                {deployment.created}
              </td>
            </tr>
          ))}

          {deployments.length === 0 && (
            <tr>
              <td
                colSpan="8"
                className="px-4 py-12 text-center text-sm text-slate-400"
              >
                No deployments found.
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
}