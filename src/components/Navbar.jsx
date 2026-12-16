import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Shield, BookOpen, Wrench, FlaskConical, GraduationCap, Menu, X, Search } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/', label: 'Home', icon: Shield },
  { path: '/asme', label: 'ASME Codes', icon: BookOpen },
  { path: '/ndt', label: 'NDT Inspection', icon: Wrench },
  { path: '/metallurgy', label: 'Metallurgy', icon: FlaskConical },
  { path: '/calculators', label: 'Calculators', icon: Wrench },
  { path: '/certification', label: 'Certification', icon: GraduationCap },
]

export default function Navbar() {
  const location = useLocation()
  const [open, setOpen] = React.useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white font-bold text-xs">
              W
            </div>
            <Link to="/" className="ml-2 text-xl font-bold tracking-tight text-slate-900">
              Welding Fabrication Quality
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-blue-600'
                      : 'text-slate-600 hover:text-blue-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              )
            })}
            <Link
              to="/search"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === '/search'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
              }`}
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
            </Link>
          </div>
          <button
            className="md:hidden flex items-center text-slate-600"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-4 space-y-2">
            <Link
              to="/search"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === '/search'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
              }`}
              onClick={() => setOpen(false)}
            >
              <Search className="w-4 h-4" />
              Search
            </Link>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </nav>
  )
}
