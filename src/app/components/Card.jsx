import { useDrag } from "react-dnd"
import { GripVertical, Trash2, Edit2 } from "lucide-react"

export function Card({ card, onDelete, onEdit }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "CARD",
    item: card,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }))

  return (
    <div
      ref={drag}
      className={`
        group relative bg-white rounded-xl border border-gray-200 p-3
        shadow-sm transition-all duration-200
        hover:shadow-md hover:-translate-y-[2px]
        ${isDragging ? "opacity-50 scale-[0.98]" : ""}
      `}
    >
      {/* Drag Indicator */}
      <div className="absolute left-1 top-1 opacity-0 group-hover:opacity-100 transition">
        <GripVertical className="w-4 h-4 text-gray-400" />
      </div>

      {/* Content */}
      <div className="pl-4">
        <h4 className="text-sm font-medium text-gray-800 leading-snug break-words">
          {card.title}
        </h4>

        {card.description && (
          <p className="text-xs text-gray-500 mt-1 line-clamp-2 break-words">
            {card.description}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="absolute right-2 top-2 flex gap-1 opacity-0 group-hover:opacity-100 transition">
        <button
          onClick={() => onEdit(card)}
          className="p-1.5 rounded-md text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onDelete(card.id)}
          className="p-1.5 rounded-md text-gray-500 hover:text-red-600 hover:bg-red-50 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}