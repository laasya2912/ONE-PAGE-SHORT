import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import {
  Search,
  Bell,
  ChevronDown,
  UserRound,
  LogOut,
  LayoutDashboard,
  FileText,
  Upload,
  ShieldCheck,
  ClipboardList,
  ChevronRight,
  X,
  CheckCircle2,
  Settings,
  HelpCircle,
  Menu,
} from 'lucide-react'

const pages = [
  {
    name: 'Dashboard',
    title: 'Overview',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Notification',
    title: 'Notification Upload',
    path: '/notification',
    icon: FileText,
  },
  {
    name: 'Documents',
    title: 'Document Management',
    path: '/documents',
    icon: Upload,
  },
  {
    name: 'Verification',
    title: 'Verification Results',
    path: '/verification',
    icon: ShieldCheck,
  },
  {
    name: 'Reports',
    title: 'Preliminary Application Report',
    path: '/reports',
    icon: ClipboardList,
  },
  {
    name: 'Settings',
    title: 'Account Preferences',
    path: '/settings',
    icon: Settings,
  },
  {
    name: 'Help & Support',
    title: 'Support Center',
    path: '/help',
    icon: HelpCircle,
  },
]

function Navbar({ user, onLogout, onMenuClick }) {
  const navigate = useNavigate()
  const location = useLocation()

  const [search, setSearch] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const currentPage =
    pages.find((page) => page.path === location.pathname) || pages[0]

  const filteredPages = pages.filter((page) =>
    `${page.name} ${page.title}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )

  useEffect(() => {
    setSearch('')
    setShowSearch(false)
    setShowNotifications(false)
    setShowProfile(false)
  }, [location.pathname])

  const handleNavigation = (path) => {
    navigate(path)
    setSearch('')
    setShowSearch(false)
    setShowProfile(false)
    setShowNotifications(false)
  }

  const handleLogout = () => {
    if (
      !window.confirm(
        'Are you sure you want to log out? Your current uploaded files will be cleared.'
      )
    ) {
      return
    }

    setShowProfile(false)

    if (onLogout) {
      onLogout()
    }

    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-30 flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6 lg:px-8">

     {/* PAGE TITLE */}

<div className="flex min-w-0 items-center gap-3">

  <button
    type="button"
    onClick={onMenuClick}
    aria-label="Open navigation menu"
    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-teal-50 hover:text-teal-600 lg:hidden"
  >
    <Menu size={23} />
  </button>

  <div>

    <div className="flex items-center gap-2 text-xs text-slate-400">

      <span>Workspace</span>

      <ChevronRight size={13} />

      <span className="font-medium text-teal-600">
        {currentPage.name}
      </span>

    </div>

    <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
      {currentPage.title}
    </h2>

  </div>

</div>

      {/* RIGHT SECTION */}

      <div className="flex items-center gap-4">

        {/* SEARCH */}

        <div className="relative hidden md:block">

          <div className="relative">

            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              aria-label="Search pages"
              placeholder="Search anything..."
              value={search}
              onFocus={() => {
                setShowSearch(true)
                setShowNotifications(false)
                setShowProfile(false)
              }}
              onChange={(e) => {
                setSearch(e.target.value)
                setShowSearch(true)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setShowSearch(false)
                }

                if (e.key === 'Enter' && filteredPages.length > 0) {
                  handleNavigation(filteredPages[0].path)
                }
              }}
              className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 xl:w-72"
            />

            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={16} />
              </button>
            )}

          </div>

          {/* SEARCH RESULTS */}

          {showSearch && (
            <div className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">

              <div className="flex items-center justify-between px-3 py-2">

                <p className="text-xs font-semibold text-slate-400">
                  QUICK NAVIGATION
                </p>

                <button
                  aria-label="Close search"
                  onClick={() => setShowSearch(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X size={15} />
                </button>

              </div>

              {filteredPages.length > 0 ? (

                filteredPages.map((page) => {
                  const Icon = page.icon

                  return (
                    <button
                      key={page.path}
                      onClick={() => handleNavigation(page.path)}
                      className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-teal-50"
                    >

                      <div className="rounded-lg bg-slate-100 p-2 text-teal-600">
                        <Icon size={18} />
                      </div>

                      <div className="flex-1">

                        <p className="text-sm font-semibold text-slate-700">
                          {page.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {page.title}
                        </p>

                      </div>

                      <ChevronRight
                        size={16}
                        className="text-slate-400"
                      />

                    </button>
                  )
                })

              ) : (

                <p className="p-5 text-center text-sm text-slate-500">
                  No matching pages found.
                </p>

              )}

            </div>
          )}

        </div>

        {/* NOTIFICATIONS */}

        <div className="relative">

          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={showNotifications}
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowProfile(false)
              setShowSearch(false)
            }}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-600"
          >
            <Bell size={21} />
          </button>

          {showNotifications && (

            <div className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-slate-200 bg-white shadow-xl">

              <div className="flex items-center justify-between border-b border-slate-100 p-4">

                <h3 className="font-bold text-slate-800">
                  Notifications
                </h3>

                <button
                  aria-label="Close notifications"
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X size={17} />
                </button>

              </div>

              <div className="p-7 text-center">

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <CheckCircle2 size={27} />
                </div>

                <h4 className="mt-4 text-sm font-semibold text-slate-700">
                  No new notifications
                </h4>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Verification updates and deadline reminders
                  will appear here after backend integration.
                </p>

              </div>

            </div>

          )}

        </div>

        {/* DIVIDER */}

        <div className="hidden h-9 w-px bg-slate-200 sm:block" />

        {/* USER PROFILE */}

        <div className="relative">

          <button
            type="button"
            aria-label="User profile"
            aria-expanded={showProfile}
            onClick={() => {
              setShowProfile(!showProfile)
              setShowNotifications(false)
              setShowSearch(false)
            }}
            className="flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-slate-50"
          >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b1730] text-teal-400">

              {user?.name ? (
                <span className="text-lg font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              ) : (
                <UserRound size={21} />
              )}

            </div>

            <div className="hidden max-w-36 text-left lg:block">

              <h4 className="truncate text-sm font-semibold text-slate-800">
                {user?.name || 'Applicant'}
              </h4>

              <p className="mt-1 text-xs text-slate-400">
                Applicant Account
              </p>

            </div>

            <ChevronDown
              size={17}
              className={`text-slate-400 transition-transform ${
                showProfile ? 'rotate-180' : ''
              }`}
            />

          </button>

          {/* PROFILE DROPDOWN */}

          {showProfile && (

            <div className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

              <div className="border-b border-slate-100 bg-slate-50 p-5">

                <div className="flex items-center gap-3">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0b1730] text-lg font-bold text-teal-400">
                    {user?.name?.charAt(0).toUpperCase() || 'A'}
                  </div>

                  <div className="min-w-0">

                    <h4 className="truncate text-sm font-bold text-slate-800">
                      {user?.name || 'Applicant'}
                    </h4>

                    <p className="mt-1 truncate text-xs text-slate-500">
                      {user?.email || 'Demo Workspace'}
                    </p>

                  </div>

                </div>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-[10px] font-semibold text-teal-700">

                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />

                  Demo Session

                </div>

              </div>

              <div className="p-2">

                <button
                  onClick={() => handleNavigation('/dashboard')}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </button>

                <button
                  onClick={() => handleNavigation('/reports')}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  <ClipboardList size={18} />
                  My Reports
                </button>

                <button
                  onClick={() => handleNavigation('/settings')}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  <Settings size={18} />
                  Settings
                </button>

                <button
                  onClick={() => handleNavigation('/help')}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  <HelpCircle size={18} />
                  Help & Support
                </button>

              </div>

              <div className="border-t border-slate-100 p-2">

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </button>

              </div>

            </div>

          )}

        </div>

      </div>

    </header>
  )
}

export default Navbar