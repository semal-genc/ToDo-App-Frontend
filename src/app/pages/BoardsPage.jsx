import { useState } from "react";
import { Plus } from "lucide-react";
import { BoardCard } from "../components/BoardCard";
import { dataStore } from "../data/mockData";

export function BoardsPage() {
  const [boards, setBoards] = useState(dataStore.getBoards());
  const [isCreating, setIsCreating] = useState(false);
  const [newBoardTitle, setNewBoardTitle] = useState("");
  const [selectedColor, setSelectedColor] = useState("bg-blue-500");

  const colors = [
    "bg-blue-500",
    "bg-purple-500",
    "bg-green-500",
    "bg-orange-500",
    "bg-red-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-teal-500",
  ];

  const handleCreateBoard = (e) => {
    e.preventDefault();
    if (!newBoardTitle.trim()) return;

    dataStore.addBoard({
      title: newBoardTitle.trim(),
      color: selectedColor,
      ownerId: dataStore.currentUserId,
    });
    setBoards(dataStore.getBoards());
    setNewBoardTitle("");
    setSelectedColor("bg-blue-500");
    setIsCreating(false);
  };

  const getBoardMemberCount = (boardId) => dataStore.getBoardMembers(boardId).length;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Panolarım</h1>
            <p className="text-gray-600">Toplam {boards.length} pano</p>
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-5 h-5" />
            Yeni Pano
          </button>
        </div>

        {/* Create Board Modal */}
        {isCreating && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Yeni Pano Oluştur
              </h2>
              <form onSubmit={handleCreateBoard} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Pano Başlığı</label>
                  <input
                    autoFocus
                    type="text"
                    value={newBoardTitle}
                    onChange={(e) => setNewBoardTitle(e.target.value)}
                    placeholder="Örn: Web Tasarım Projesi"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="flex gap-2 justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCreating(false);
                      setNewBoardTitle("");
                      setSelectedColor("bg-blue-500");
                    }}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Oluştur
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Boards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {boards.map((board) => (
            <BoardCard
              key={board.id}
              board={board}
              memberCount={getBoardMemberCount(board.id)}
            />
          ))}
        </div>

        {/* Empty State */}
        {boards.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 mb-4">Henüz pano oluşturmadınız</p>
            <button
              onClick={() => setIsCreating(true)}
              className="text-blue-600 hover:text-blue-800 transition"
            >
              İlk panonuzu oluşturun
            </button>
          </div>
        )}
      </div>
    </div>
  );
}