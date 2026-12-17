import {
  Server,
  Cpu,
  HardDrive,
  MemoryStick,
  CircleCheck,
  CircleX,
} from "lucide-react";

import { servers } from "../data/dashboardData";

function ResourceBar({ label, value, icon: Icon }) {
  return (
    <div className="space-y-2 ">

      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-2 text-slate-500">
          <Icon size={14} />
          {label}
        </span>

        <span className="font-semibold text-slate-700">
          {value}%
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-500"
          style={{ width: `${value}%` }}
        />
      </div>

    </div>
  );
}

export default function ServerOverview() {
  return (
    <div className="rounded-xl border 
    m-5 border-slate-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 p-5">

        <div>
          <h2 className="font-semibold text-slate-900">
            Server overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Resource utilization across your servers
          </p>
        </div>

        <Server className="text-indigo-600" size={21} />

      </div>

      {/* Servers */}
      <div className="grid grid-cols-1 divide-y divide-slate-100 md:grid-cols-2 xl:grid-cols-3 xl:divide-x xl:divide-y-0">

        {servers.map((server) => (

          <div key={server.id} className="space-y-5 p-5">

            {/* Server name */}
            <div className="flex items-start justify-between">

              <div>
                <h3 className="font-semibold text-slate-800">
                  {server.name}
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  {server.ip}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {server.region}
                </p>
              </div>

              {server.status === "Online" ? (
                <span className="flex items-center gap-1 text-xs font-medium text-green-600">
                  <CircleCheck size={15} />
                  Online
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs font-medium text-red-600">
                  <CircleX size={15} />
                  Offline
                </span>
              )}

            </div>

            {/* Resource utilization */}
            {server.status === "Online" ? (

              <div className="space-y-4">

                <ResourceBar
                  label="CPU"
                  value={server.cpu}
                  icon={Cpu}
                />

                <ResourceBar
                  label="Memory"
                  value={server.memory}
                  icon={MemoryStick}
                />

                <ResourceBar
                  label="Disk"
                  value={server.disk}
                  icon={HardDrive}
                />

              </div>

            ) : (

              <div className="rounded-lg bg-red-50 p-4 text-center text-sm text-red-600">
                Server unavailable
              </div>

            )}

          </div>

        ))}

      </div>

    </div>
  );
}