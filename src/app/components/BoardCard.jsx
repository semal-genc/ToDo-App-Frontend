import { Link } from "react-router"
import { MoreVertical, Users } from "lucide-react"

export function BoardCard({ board, memberCount }) {
  return (
    <Link
      to={`/board/${board.id}`}
      className="group block"
    >
      <div className="relative h-36 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">

        {/* Top gradient bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 rounded-t-2xl bg-gradient-to-r from-indigo-500 to-purple-500"></div>

        {/* Header */}
        <div className="flex items-start justify-between">
          <h3 className="text-gray-800 font-semibold text-sm leading-tight line-clamp-2">
            {board.title}
          </h3>

          <button
            onClick={(e) => {
              e.preventDefault()
            }}
            className="opacity-0 group-hover:opacity-100 transition p-1 rounded-lg hover:bg-gray-100"
          >
            <MoreVertical className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Footer */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Users className="w-4 h-4" />
            <span>{memberCount} üye</span>
          </div>

          <span className="text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 transition">
            Aç
          </span>
        </div>
      </div>
    </Link>
  )
}