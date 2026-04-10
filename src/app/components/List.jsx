import { useDrop } from "react-dnd"
import { useState, useEffect } from "react"
import { Plus, MoreVertical, X, Check } from "lucide-react"
import { Card } from "./Card"

export function List({
  list,
  cards,
  onAddCard,
  onMoveCard,
  onDeleteCard,
  onEditCard,
  onDeleteList,
  onUpdateListTitle,
}) {
  const [isAdding, setIsAdding] = useState(false)
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [titleValue, setTitleValue] = useState(list.title)
  const [cardTitle, setCardTitle] = useState("")
  const [cardDescription, setCardDescription] = useState("")

  useEffect(() => {
    setTitleValue(list.title)
  }, [list.title])

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "CARD",
    drop: (item) => {
      if (item.listId !== list.id) {
        onMoveCard(item.id, list.id)
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }))

  const handleAddCard = (e) => {
    e.preventDefault()

    if (!cardTitle.trim()) return

    onAddCard(list.id, cardTitle.trim(), cardDescription.trim())

    setCardTitle("")
    setCardDescription("")
    setIsAdding(false)
  }

  const handleSaveTitle = () => {
    if (titleValue.trim() && titleValue !== list.title) {
      onUpdateListTitle(list.id, titleValue.trim())
    }
    setIsEditingTitle(false)
  }

  return (
    <div className="w-80 flex-shrink-0">
      <div className="bg-gray-50 rounded-2xl p-3 flex flex-col max-h-[85vh] border border-gray-200 shadow-sm">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-3 group">
          {isEditingTitle ? (
            <div className="flex items-center gap-2 flex-1">
              <input
                autoFocus
                value={titleValue}
                onChange={(e) => setTitleValue(e.target.value)}
                onBlur={handleSaveTitle}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSaveTitle()
                  if (e.key === "Escape") {
                    setTitleValue(list.title)
                    setIsEditingTitle(false)
                  }
                }}
                className="flex-1 px-3 py-1.5 rounded-lg border border-indigo-400 text-sm focus:outline-none"
              />

              <button
                onClick={handleSaveTitle}
                className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg"
              >
                <Check className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <h3
                onClick={() => setIsEditingTitle(true)}
                className="text-sm font-semibold text-gray-800 px-2 py-1 rounded-lg cursor-pointer hover:bg-gray-200"
              >
                {list.title}
              </h3>

              <button
                onClick={() => onDeleteList(list.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-gray-200 transition"
              >
                <MoreVertical className="w-4 h-4 text-gray-500" />
              </button>
            </>
          )}
        </div>

        {/* CARDS */}
        <div
          ref={drop}
          className={`
            flex-1 space-y-2 overflow-y-auto pr-1 rounded-xl transition
            ${isOver ? "bg-indigo-50 ring-2 ring-indigo-300" : ""}
          `}
        >
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onDelete={onDeleteCard}
              onEdit={onEditCard}
            />
          ))}
        </div>

        {/* ADD CARD */}
        <div className="mt-3">
          {isAdding ? (
            <form onSubmit={handleAddCard} className="space-y-2">
              <input
                autoFocus
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
                placeholder="Kart başlığı..."
                className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />

              <textarea
                value={cardDescription}
                onChange={(e) => setCardDescription(e.target.value)}
                placeholder="Açıklama..."
                rows={2}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
              />

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition"
                >
                  Ekle
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsAdding(false)
                    setCardTitle("")
                    setCardDescription("")
                  }}
                  className="p-1.5 rounded-lg hover:bg-gray-200"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setIsAdding(true)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 rounded-xl hover:bg-gray-200 transition"
            >
              <Plus className="w-4 h-4" />
              Kart ekle
            </button>
          )}
        </div>
      </div>
    </div>
  )
}