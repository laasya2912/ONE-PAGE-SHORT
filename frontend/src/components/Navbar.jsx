import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import {
  Bell,
  Search,
  UserRound,
  ChevronRight,
  ChevronDown,
  FileText,
  LayoutDashboard,
  Upload,
  ShieldCheck,
  ClipboardList,
  X,
} from 'lucide-react'

const pages = [
  {
    name: 'Dashboard',
    title: 'Overview',
    path: '/',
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
    title: 'Verification Report',
    path: '/reports',
    icon: ClipboardList,
  },
]

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const currentPage =
    pages.find((page) => page.path === location.pathname) || pages[0]

  const filteredPages = pages.filter((page) =>
    `${page.name} ${page.title}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const handleNavigation = (path) => {
    navigate(path)
    setSearch('')
    setShowSearch(false)
  }

  return (
    <header className="sticky top-0 z-30 flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur-md lg:px-8">

      {/* Breadcrumb and Page Title */}
      <div>

        <div className="flex items-center gap-2 text-xs text-slate-500">

          <span>Workspace</span>

          <ChevronRight size={13} />

          <span className="font-semibold text-teal-700">
            {currentPage.name}
          </span>

        </div>

        <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
          {currentPage.title}
        </h2>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 lg:gap-5">

        {/* Search */}
        <div className="relative hidden md:block">

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 transition focus-within:border-teal-400">

            <Search size={18} className="text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setShowSearch(true)
                setShowNotifications(false)
                setShowProfile(false)
              }}
              onFocus={() => {
                setShowSearch(true)
                setShowNotifications(false)
                setShowProfile(false)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setShowSearch(false)
                }

                if (e.key === 'Enter' && filteredPages.length > 0) {
                  handleNavigation(filteredPages[0].path)
                }
              }}
              placeholder="Search pages..."
              aria-label="Search pages"
              className="w-36 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 xl:w-52"
            />

            {showSearch && (
              <button
                onClick={() => {
                  setSearch('')
                  setShowSearch(false)
                }}
                aria-label="Close search"
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={15} />
              </button>
            )}

          </div>

          {/* Search Results */}
          {showSearch && (
            <div className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">

              <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Quick Navigation
              </p>

              {filteredPages.length > 0 ? (
                filteredPages.map((page) => {
                  const Icon = page.icon

                  return (
                    <button
                      key={page.path}
                      onClick={() => handleNavigation(page.path)}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
                    >
                      <Icon size={18} />

                      <span className="flex-1">
                        {page.name}
                      </span>

                      <ChevronRight size={15} />
                    </button>
                  )
                })
              ) : (
                <p className="px-3 py-5 text-center text-sm text-slate-500">
                  No matching pages found.
                </p>
              )}

            </div>
          )}

        </div>

        {/* Notifications */}
        <div className="relative">

          <button
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowProfile(false)
              setShowSearch(false)
            }}
            aria-label="Notifications"
            aria-expanded={showNotifications}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
          >
            <Bell size={21} strokeWidth={1.8} />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-4 w-72 rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-80">

              <div className="flex items-center justify-between border-b border-slate-100 p-5">

                <h3 className="text-base font-bold text-slate-900">
                  Notifications
                </h3>

                <button
                  onClick={() => setShowNotifications(false)}
                  aria-label="Close notifications"
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X size={18} />
                </button>

              </div>

              <div className="px-5 py-9 text-center">

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <Bell size={25} />
                </div>

                <h4 className="mt-4 text-sm font-bold text-slate-800">
                  No new notifications
                </h4>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Application deadlines, correction windows and
                  verification updates will appear here when available.
                </p>

              </div>

            </div>
          )}

        </div>

        {/* Divider */}
        <div className="hidden h-9 w-px bg-slate-200 sm:block" />

        {/* Applicant Profile */}
        <div className="relative">

          <button
            onClick={() => {
              setShowProfile(!showProfile)
              setShowNotifications(false)
              setShowSearch(false)
            }}
            aria-label="Applicant profile"
            aria-expanded={showProfile}
            className="flex items-center gap-3 rounded-xl p-1.5 text-left transition hover:bg-slate-50"
          >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-950 text-white">
              <UserRound size={22} strokeWidth={1.8} />
            </div>

            <div className="hidden sm:block">

              <p className="text-sm font-bold text-slate-800">
                Applicant
              </p>

              <p className="mt-0.5 text-xs text-slate-500">
                Personal Workspace
              </p>

            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-400 transition-transform sm:block ${
                showProfile ? 'rotate-180' : ''
              }`}
            />

          </button>

          {/* Profile Dropdown */}
          {showProfile && (
            <div className="absolute right-0 top-full mt-4 w-64 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-950 text-white">
                  <UserRound size={24} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Applicant
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Guest Workspace
                  </p>
                </div>

              </div>

              <div className="my-4 border-t border-slate-100" />

              <div className="rounded-xl bg-teal-50 p-3">

                <p className="text-xs font-semibold text-teal-800">
                  Frontend Preview
                </p>

                <p className="mt-1 text-xs leading-5 text-teal-700">
                  You are currently using the application in guest mode.
                </p>

              </div>

            </div>
          )}

        </div>

      </div>

    </header>
  )
}

export default Navbar