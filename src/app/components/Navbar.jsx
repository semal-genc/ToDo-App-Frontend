import { Link, useLocation } from "react-router"
import { LayoutDashboard, Users } from "lucide-react"

export function Navbar() {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname.startsWith(path)
  }

  const navItems = [
    {
      name: "Panolar",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Kullanıcılar",
      path: "/users",
      icon: Users,
    },
  ]

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-sm group-hover:scale-105 transition">
            
          </div>

          <span className="text-lg font-semibold text-gray-800 tracking-tight">
            Taskify
          </span>
        </Link>

        {/* NAV ITEMS */}
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                  transition-all duration-200
                  ${
                    active
                      ? "bg-white shadow-sm text-indigo-600"
                      : "text-gray-600 hover:bg-gray-200"
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}