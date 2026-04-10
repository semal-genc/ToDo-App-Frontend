import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { ArrowLeft, Plus, Users, Trash2 } from "lucide-react";
import { List } from "../components/List";
import { BoardMembersModal } from "../components/BoardMembersModal";
import { CardEditModal } from "../components/CardEditModal";
import { dataStore } from "../data/mockData";

export function BoardDetailPage() {
  const { boardId } = useParams();
  const navigate = useNavigate();
  const [board, setBoard] = useState(dataStore.getBoard(boardId));
  const [lists, setLists] = useState(dataStore.getLists(boardId));
  const [showMembersModal, setShowMembersModal] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");
  const [members, setMembers] = useState(dataStore.getBoardMembers(boardId));

  if (!board) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Pano bulunamadı</p>
          <button
            onClick={() => navigate("/")}
            className="text-blue-600 hover:text-blue-800"
          >
            Panolara dön
          </button>
        </div>
      </div>
    );
  }

  const handleAddList = (e) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;

    const maxOrder = Math.max(0, ...lists.map((l) => l.order));
    dataStore.addList({
      title: newListTitle.trim(),
      boardId,
      order: maxOrder + 1,
    });
    setLists(dataStore.getLists(boardId));
    setNewListTitle("");
    setIsAddingList(false);
  };

  const handleDeleteList = (listId) => {
    if (confirm("Bu listeyi ve içindeki tüm kartları silmek istediğinizden emin misiniz?")) {
      dataStore.deleteList(listId);
      setLists(dataStore.getLists(boardId));
    }
  };

  const handleUpdateListTitle = (listId, title) => {
    dataStore.updateList(listId, { title });
    setLists(dataStore.getLists(boardId));
  };

  const handleAddCard = (listId, title, description) => {
    const cardsInList = dataStore.getCards(listId);
    const maxOrder = Math.max(0, ...cardsInList.map((c) => c.order));
    dataStore.addCard({ title, description, listId, order: maxOrder + 1 });
    setLists(dataStore.getLists(boardId));
  };

  const handleMoveCard = (cardId, toListId) => {
    dataStore.moveCard(cardId, toListId);
    setLists(dataStore.getLists(boardId));
  };

  const handleDeleteCard = (cardId) => {
    dataStore.deleteCard(cardId);
    setLists(dataStore.getLists(boardId));
  };

  const handleEditCard = (card) => setEditingCard(card);

  const handleSaveCard = (card) => {
    dataStore.updateCard(card.id, { title: card.title, description: card.description });
    setLists(dataStore.getLists(boardId));
  };

  const handleDeleteBoard = () => {
    if (confirm("Bu panoyu silmek istediğinizden emin misiniz?")) {
      dataStore.deleteBoard(boardId);
      navigate("/");
    }
  };

  const allUsers = dataStore.getUsers();

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <div className="bg-blue-600 shadow-md">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/")}
                className="p-2 text-white rounded hover:bg-blue-500 transition"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-white text-2xl font-semibold">{board.title}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowMembersModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/30 hover:bg-white/50 text-white rounded transition"
              >
                <Users className="w-5 h-5" />
                <span>Üyeler ({members.length})</span>
              </button>
              <button
                onClick={handleDeleteBoard}
                className="p-2 bg-red-600 hover:bg-red-700 text-white rounded transition"
                aria-label="Delete board"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Lists */}
        <div className="p-6 overflow-x-auto">
          <div className="flex gap-4 min-h-[calc(100vh-160px)]">
            {lists.map((list) => (
              <List
                key={list.id}
                list={list}
                cards={dataStore.getCards(list.id)}
                onAddCard={handleAddCard}
                onMoveCard={handleMoveCard}
                onDeleteCard={handleDeleteCard}
                onEditCard={handleEditCard}
                onDeleteList={handleDeleteList}
                onUpdateListTitle={handleUpdateListTitle}
              />
            ))}

            {/* Add List */}
            {isAddingList ? (
              <div className="bg-gray-200 rounded p-3 w-72 flex-shrink-0">
                <form onSubmit={handleAddList} className="space-y-2">
                  <input
                    autoFocus
                    type="text"
                    value={newListTitle}
                    onChange={(e) => setNewListTitle(e.target.value)}
                    placeholder="Liste başlığı..."
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        setIsAddingList(false);
                        setNewListTitle("");
                      }
                    }}
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm transition"
                    >
                      Ekle
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsAddingList(false); setNewListTitle(""); }}
                      className="px-3 py-1.5 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 text-sm transition"
                    >
                      İptal
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <button
                onClick={() => setIsAddingList(true)}
                className="bg-white/50 hover:bg-white/70 rounded p-3 w-72 flex-shrink-0 flex items-center gap-2 text-gray-700 transition"
              >
                <Plus className="w-5 h-5" />
                <span>Liste ekle</span>
              </button>
            )}
          </div>
        </div>

        {/* Modals */}
        <BoardMembersModal
          isOpen={showMembersModal}
          onClose={() => setShowMembersModal(false)}
          members={members}
          allUsers={allUsers}
          onAddMember={(userId) => {
            dataStore.addBoardMember(boardId, userId);
            setMembers(dataStore.getBoardMembers(boardId));
          }}
          onRemoveMember={(userId) => {
            dataStore.removeBoardMember(boardId, userId);
            setMembers(dataStore.getBoardMembers(boardId));
          }}
        />

        {editingCard && (
          <CardEditModal
            isOpen={true}
            onClose={() => setEditingCard(null)}
            card={editingCard}
            onSave={handleSaveCard}
          />
        )}
      </div>
    </DndProvider>
  );
}