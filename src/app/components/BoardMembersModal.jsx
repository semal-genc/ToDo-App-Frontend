import { useState } from "react"
import { X, UserPlus, Trash2 } from "lucide-react"

export function BoardMembersModal({
  isOpen,
  onClose,
  members,
  allUsers,
  onAddMember,
  onRemoveMember,
}) {
  const [searchTerm, setSearchTerm] = useState("")

  if (!isOpen) return null

  const memberIds = new Set(members.map((m) => m.id))
  const availableUsers = allUsers.filter((u) => !memberIds.has(u.id))

  const filteredUsers = availableUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl flex flex-col max-h-[85vh] overflow-hidden">

        {/* HEADER */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Pano Üyeleri
          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">

          {/* MEMBERS */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-600">
                Üyeler
              </h3>
              <span className="text-xs text-gray-400">
                {members.length} kişi
              </span>
            </div>

            <div className="space-y-2">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-sm font-medium">
                      {member.name?.[0]}
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {member.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {member.email}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveMember(member.id)}
                    className="opacity-0 group-hover:opacity-100 p-2 rounded-lg text-red-500 hover:bg-red-50 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* ADD USER */}
          {availableUsers.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-3">
                Üye Ekle
              </h3>

              <input
                type="text"
                placeholder="İsim veya e-posta ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm mb-3"
              />

              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-sm font-medium">
                        {user.name?.[0]}
                      </div>

                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onAddMember(user.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 rounded-lg text-indigo-500 hover:bg-indigo-50 transition"
                    >
                      <UserPlus className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {filteredUsers.length === 0 && searchTerm && (
                  <p className="text-sm text-gray-400 text-center py-6">
                    Sonuç bulunamadı
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}