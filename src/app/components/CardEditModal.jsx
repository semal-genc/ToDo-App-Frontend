import { useEffect, useState } from "react"
import { X } from "lucide-react"

export function CardEditModal({
  isOpen,
  onClose,
  card,
  onSave,
}) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  
  useEffect(() => {
    if (card) {
      setTitle(card.title || "")
      setDescription(card.description || "")
    }
  }, [card])

  if (!isOpen || !card) return null

  const handleSave = (e) => {
    e.preventDefault()

    if (!title.trim()) return

    onSave({
      ...card,
      title: title.trim(),
      description: description.trim(),
    })

    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Kartı Düzenle
          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSave} className="p-5 space-y-5">

          {/* TITLE */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Başlık
            </label>

            <input
              autoFocus
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              placeholder="Kart başlığı..."
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Açıklama
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
              placeholder="Detay ekle (opsiyonel)..."
            />
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition"
            >
              İptal
            </button>

            <button
              type="submit"
              disabled={!title.trim()}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 transition"
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}