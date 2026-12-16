import { NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  FileText,
  Upload,
  ShieldCheck,
  ClipboardList,
  Settings,
  HelpCircle,
  ScanLine,
  ChevronRight,
  UserRound,
} from 'lucide-react'

const menuItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Notification', path: '/notification', icon: FileText },
  { label: 'Documents', path: '/documents', icon: Upload },
  { label: 'Verification', path: '/verification', icon: ShieldCheck },
  { label: 'Reports', path: '/reports', icon: ClipboardList },
]

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col overflow-y-auto bg-[#0b1730] px-4 py-6 text-white">

      {/* Brand */}
      <div className="mb-10 px-2">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-400 text-blue-950">
            <ScanLine size={26} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-base font-extrabold tracking-tight">
              ONE PAGE
              <span className="text-teal-400"> SHORT</span>
            </h1>

            <p className="mt-1 text-[10px] tracking-wide text-slate-400">
              AI APPLICATION VERIFICATION
            </p>
          </div>

        </div>

      </div>

      {/* Workspace */}
      <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
        Workspace
      </p>

      <nav className="flex flex-col gap-2">

        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-teal-400/10 text-teal-300'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >

              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 h-7 w-1 rounded-r-full bg-teal-400" />
                  )}

                  <Icon size={20} strokeWidth={1.8} />

                  <span className="flex-1">
                    {item.label}
                  </span>

                  {isActive && (
                    <ChevronRight size={15} />
                  )}
                </>
              )}

            </NavLink>
          )
        })}

      </nav>

      {/* Support Section */}
      <div className="mt-9">

        <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
          Preferences
        </p>

        <div className="space-y-2">

          <button
            disabled
            title="Coming soon"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-slate-400 opacity-60"
          >
            <Settings size={20} strokeWidth={1.8} />
            Settings
          </button>

          <button
            disabled
            title="Coming soon"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-slate-400 opacity-60"
          >
            <HelpCircle size={20} strokeWidth={1.8} />
            Help & Support
          </button>

        </div>

      </div>

      {/* Bottom Section */}
      <div className="mt-auto pt-8">

        {/* AI Information Card */}
        <div className="mb-5 rounded-2xl border border-teal-400/10 bg-teal-400/5 p-4">

          <div className="flex items-center gap-2 text-teal-300">
            <ShieldCheck size={18} />

            <h3 className="text-xs font-bold">
              Smart Verification
            </h3>
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-400">
            Detect application deficiencies before they become
            missed opportunities.
          </p>

        </div>

        {/* Applicant Profile */}
        <div className="flex items-center gap-3 border-t border-white/10 px-2 pt-5">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-400/10 text-teal-300">
            <UserRound size={21} />
          </div>

          <div className="flex-1">
            <h4 className="text-sm font-semibold text-white">
              Applicant
            </h4>

            <p className="mt-1 text-xs text-slate-500">
              Personal Workspace
            </p>
          </div>

        </div>

      </div>

    </aside>
  )
}

export default Sidebar