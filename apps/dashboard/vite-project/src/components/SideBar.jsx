
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Rocket,
  Server,
  Layers,
  ScrollText,
  Activity,
  Settings,
  ChevronDown,
  Zap
} from "lucide-react";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Overview", icon: LayoutDashboard,link:"/" },
      { name: "Projects", icon: FolderKanban,link:"/projects" },
      { name: "Deployments", icon: Rocket,link:"/deployments" },
    ],
  },
  {
    title: "INFRASTRUCTURE",
    items: [
      { name: "Servers", icon: Server,link:"/servers" },
      { name: "Environments", icon: Layers,link:"/enviroments" },
    ],
  },
  {
    title: "OBSERVABILITY",
    items: [
      { name: "Deployment Logs", icon: ScrollText },
      { name: "Activity", icon: Activity },
    ],
  },
];

export default function SideBar() {
  return (
<aside className="fixed left-0 top-0 flex h-screen w-64 flex-col border-r border-slate-200 bg-white">

      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
          <Zap size={21} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            AutoDeploy
          </h1>
          <p className="text-xs text-slate-500">
            Deployment Platform
          </p>
        </div>
      </div>

      {/* Workspace Selector */}
      <div className="px-4 py-5">
        <button className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 hover:bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-100 text-xs font-bold text-indigo-700">
              R
            </div>
            <span className="text-sm font-medium text-slate-700">
              Personal Workspace
            </span>
          </div>

          <ChevronDown size={16} className="text-slate-500" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-4">

        {navigation.map((group) => (
          <div key={group.title}>

            <p className="mb-3 px-2 text-xs font-semibold tracking-wider text-slate-400">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (

                
                  <NavLink
  key={item.name}
  to={item.link}
  end={item.link === "/"}
  className={({ isActive }) =>
    `flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
      isActive
        ? "bg-indigo-50 font-semibold text-indigo-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`
  }
>
  <Icon size={18} />
  {item.name}
</NavLink>
                );
              })}
            </div>

          </div>
        ))}

      </nav>

      {/* Settings */}
      <div className="border-t border-slate-200 p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-100">
          <Settings size={18} />
          Settings
        </button>

        {/* User Profile */}
        <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
            RG
          </div>

          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-semibold text-slate-800">
              Rohit Garud
            </p>
            <p className="truncate text-xs text-slate-500">
              Personal Account
            </p>
          </div>

          <ChevronDown size={16} className="text-slate-400" />
        </div>
      </div>

    </aside>
  );
}