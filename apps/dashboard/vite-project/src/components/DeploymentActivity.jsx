import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { deploymentActivity } from "../data/dashboardData";

export default function DeploymentActivity() {
  const totalSuccessful = deploymentActivity.reduce(
    (total, day) => total + day.successful,
    0
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 m-5 shadow-sm w-">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-slate-900">
            Deployment activity
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Successful and failed deployments over the last 7 days
          </p>
        </div>

        <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 outline-none">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
        </select>
      </div>

      {/* Chart */}
      <div className="h-65 w-full">

        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={deploymentActivity}
            margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip/>

            <Bar
              dataKey="successful"
              stackId="a"
              fill="#5865e9"
              radius={[2, 2, 0, 0]}
            />

            <Bar
              dataKey="failed"
              stackId="a"
              fill="#e87979"
              radius={[4, 4, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between text-sm">

        <div className="flex gap-5">

          <span className="flex items-center gap-2 text-slate-500">
            <span className="h-2.5 w-2.5 rounded-sm bg-indigo-500"></span>
            Successful
          </span>

          <span className="flex items-center gap-2 text-slate-500">
            <span className="h-2.5 w-2.5 rounded-sm bg-red-400"></span>
            Failed
          </span>

        </div>

        <p className="text-slate-500">
          <strong className="text-slate-900">{totalSuccessful}</strong>
          {" "}successful this week
        </p>

      </div>

    </div>
  );
}