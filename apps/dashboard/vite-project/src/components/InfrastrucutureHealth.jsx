import { ArrowUpRight } from "lucide-react";

import { infrastructureHealth } from "../data/dashboardData";

export default function InfrastructureHealth() {
  const {
    score,
    uptime,
    responseTime,
    lastChecked,
    status,
  } = infrastructureHealth;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 m-5 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h2 className="font-semibold text-slate-900">
            Infrastructure health
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Across all connected servers
          </p>
        </div>

        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
          ● {status}
        </span>

      </div>

      {/* Health Score */}
      <div className="my-7 flex items-center gap-4">

        <div
          className="flex h-24 w-24 items-center justify-center rounded-full border-[7px] border-green-500"
        >
          <p className="text-2xl font-bold text-slate-900">
            {score}
            <span className="text-xs font-normal text-slate-400">
              /100
            </span>
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">
            Everything looks good
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            All servers are responding normally.
          </p>
        </div>

      </div>

      {/* Metrics */}
      <div className="space-y-3 border-t border-slate-100 pt-5">

        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Server uptime</span>
          <span className="font-medium text-slate-900">{uptime}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Avg. response</span>
          <span className="font-medium text-slate-900">{responseTime}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Last checked</span>
          <span className="font-medium text-slate-900">{lastChecked}</span>
        </div>

      </div>

      {/* Footer */}
      <button className="mt-6 flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800">
        View infrastructure
        <ArrowUpRight size={16} />
      </button>

    </div>
  );
}