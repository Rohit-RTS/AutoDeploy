import { Search, ChevronDown } from "lucide-react";

export default function ProjectFilters({
  search,
  setSearch,
  framework,
  setFramework,
  status,
  setStatus,
  total,
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

      <div className="flex flex-wrap gap-3">

        {/* Search */}
        <div className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 sm:w-96">
          <Search size={17} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Framework filter */}
        <div className="relative">
          <select
            value={framework}
            onChange={(e) => setFramework(e.target.value)}
            className="h-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-4 pr-9 text-sm text-slate-600 outline-none"
          >
            <option value="All">All frameworks</option>
            <option value="Next.js">Next.js</option>
            <option value="Vite">Vite</option>
            <option value="FastAPI">FastAPI</option>
          </select>

          <ChevronDown
            size={15}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
        </div>

        {/* Status filter */}
        <div className="relative">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-4 pr-9 text-sm text-slate-600 outline-none"
          >
            <option value="All">All statuses</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
          </select>

          <ChevronDown
            size={15}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
        </div>

      </div>

      <span className="text-sm text-slate-400">
        {total} projects
      </span>

    </div>
  );
}