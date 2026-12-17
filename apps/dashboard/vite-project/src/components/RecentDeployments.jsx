import { GitBranch, CheckCircle2, XCircle, Clock, ArrowUpRight } from "lucide-react";

import { recentDeployments } from "../data/dashboardData";

export default function RecentDeployments() {
  return (
    <div className="overflow-hidden m-5 rounded-xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 p-5">

        <div>
          <h2 className="font-semibold text-slate-900">
            Recent deployments
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Recent activity · Sample data
          </p>
        </div>

        <button className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800">
          View all
          <ArrowUpRight size={16} />
        </button>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full text-left text-sm">

          <thead className="bg-slate-50 text-xs text-slate-500">

            <tr>
              <th className="px-5 py-4 font-medium">Project</th>
              <th className="px-5 py-4 font-medium">Environment</th>
              <th className="px-5 py-4 font-medium">Branch</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Duration</th>
              <th className="px-5 py-4 font-medium">Deployed</th>
            </tr>

          </thead>

          <tbody className="divide-y divide-slate-100">

            {recentDeployments.map((deployment) => (

              <tr
                key={deployment.id}
                className="transition-colors hover:bg-slate-50"
              >

                {/* Project */}
                <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                  {deployment.project}
                </td>

                {/* Environment */}
                <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500"></span>
                  {deployment.environment}
                </td>

                {/* Branch */}
                <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                  <span className="flex items-center gap-2">
                    <GitBranch size={15} />
                    {deployment.branch}
                  </span>
                </td>

                {/* Status */}
                <td className="whitespace-nowrap px-5 py-4">

                  {deployment.status === "Success" && (
                    <span className="flex w-fit items-center gap-1.5 rounded-md bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                      <CheckCircle2 size={14} />
                      Success
                    </span>
                  )}

                  {deployment.status === "Failed" && (
                    <span className="flex w-fit items-center gap-1.5 rounded-md bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
                      <XCircle size={14} />
                      Failed
                    </span>
                  )}

                  {deployment.status === "Running" && (
                    <span className="flex w-fit items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                      <Clock size={14} />
                      Running
                    </span>
                  )}

                </td>

                {/* Duration */}
                <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                  {deployment.duration}
                </td>

                {/* Time */}
                <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                  {deployment.deployed}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}