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
  X,
} from 'lucide-react'

const menuItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Notification',
    path: '/notification',
    icon: FileText,
  },
  {
    label: 'Documents',
    path: '/documents',
    icon: Upload,
  },
  {
    label: 'Verification',
    path: '/verification',
    icon: ShieldCheck,
  },
  {
    label: 'Reports',
    path: '/reports',
    icon: ClipboardList,
  },
]

const preferenceItems = [
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  },
  {
    label: 'Help & Support',
    path: '/help',
    icon: HelpCircle,
  },
]

function Sidebar({ user, isOpen, onClose }) {
  return (
    <>

      {/* MOBILE BACKGROUND OVERLAY */}

      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-64 flex-col overflow-y-auto bg-[#0b1730] px-4 py-6 text-white transition-transform duration-300 lg:visible lg:translate-x-0 ${
          isOpen
            ? 'visible translate-x-0'
            : 'invisible -translate-x-full'
        }`}
      >

        {/* MOBILE CLOSE BUTTON */}

        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="absolute right-3 top-3 rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X size={20} />
        </button>

        {/* BRAND */}

        <div className="mb-10 px-2 pt-7 lg:pt-0">

          <NavLink
            to="/dashboard"
            onClick={onClose}
            className="flex items-center gap-3"
          >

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

          </NavLink>

        </div>

        {/* WORKSPACE */}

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
                onClick={onClose}
                end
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

        {/* PREFERENCES */}

        <div className="mt-9">

          <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
            Preferences
          </p>

          <nav className="flex flex-col gap-2">

            {preferenceItems.map((item) => {

              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  end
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

        </div>

        {/* BOTTOM SECTION */}

        <div className="mt-auto pt-8">


          {/* LOGGED-IN USER */}

          <div className="flex items-center gap-3 border-t border-white/10 px-2 pt-5">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-400/10 text-teal-300">

              {user?.name ? (
                <span className="text-lg font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              ) : (
                <UserRound size={21} />
              )}

            </div>

            <div className="min-w-0 flex-1">

              <h4
                className="truncate text-sm font-semibold text-white"
                title={user?.name}
              >
                {user?.name || 'Applicant'}
              </h4>

              <p
                className="mt-1 truncate text-xs text-slate-400"
                title={user?.email}
              >
                {user?.email || 'Personal Workspace'}
              </p>

              <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] text-teal-300">

                <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />

                Demo Session

              </span>

            </div>

          </div>

        </div>

      </aside>

    </>
  )
}

export default Sidebar