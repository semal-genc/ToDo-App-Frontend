import { useState } from "react";
import { UserPlus, Trash2 } from "lucide-react";
import { dataStore } from "../data/mockData";

export function UsersPage() {
  const [users, setUsers] = useState(dataStore.getUsers());
  const [isCreating, setIsCreating] = useState(false);
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    dataStore.addUser({
      name: newUserName.trim(),
      email: newUserEmail.trim(),
    });
    setUsers(dataStore.getUsers());
    setNewUserName("");
    setNewUserEmail("");
    setIsCreating(false);
  };

  const handleDeleteUser = (userId) => {
    if (confirm("Bu kullanıcıyı silmek istediğinizden emin misiniz?")) {
      dataStore.deleteUser(userId);
      setUsers(dataStore.getUsers());
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Kullanıcılar</h1>
            <p className="text-gray-600">Toplam {users.length} kullanıcı</p>
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <UserPlus className="w-5 h-5" />
            Yeni Kullanıcı
          </button>
        </div>

        {/* Create User Modal */}
        {isCreating && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Yeni Kullanıcı Ekle
              </h2>
              <form onSubmit={handleCreateUser} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Ad Soyad</label>
                  <input
                    autoFocus
                    type="text"
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    placeholder="Örn: Ahmet Yılmaz"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">E-posta</label>
                  <input
                    type="email"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    placeholder="ornek@email.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="flex gap-2 justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCreating(false);
                      setNewUserName("");
                      setNewUserEmail("");
                    }}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Ekle
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs uppercase text-gray-600">Kullanıcı</th>
                <th className="px-6 py-3 text-left text-xs uppercase text-gray-600">E-posta</th>
                <th className="px-6 py-3 text-right text-xs uppercase text-gray-600">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
                      {user.name.charAt(0)}
                    </div>
                    <span className="text-gray-800">{user.name}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{user.email}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      disabled={user.id === dataStore.currentUserId}
                      className={`p-2 rounded transition ${
                        user.id === dataStore.currentUserId
                          ? "text-gray-300 cursor-not-allowed"
                          : "text-red-500 hover:bg-red-50"
                      }`}
                      aria-label="Delete user"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {users.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 mb-4">Henüz kullanıcı eklenmemiş</p>
            <button
              onClick={() => setIsCreating(true)}
              className="text-blue-600 hover:text-blue-800 transition"
            >
              İlk kullanıcıyı ekleyin
            </button>
          </div>
        )}
      </div>
    </div>
  );
}