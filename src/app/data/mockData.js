// Mock Data Store

// Initial Data
export const initialUsers = [
  { id: "1", name: "Ahmet Yılmaz", email: "ahmet@example.com" },
  { id: "2", name: "Ayşe Demir", email: "ayse@example.com" },
  { id: "3", name: "Mehmet Kaya", email: "mehmet@example.com" },
  { id: "4", name: "Fatma Şahin", email: "fatma@example.com" },
];

export const initialBoards = [
  { id: "1", title: "Web Tasarım Projesi", color: "bg-blue-500", ownerId: "1" },
  { id: "2", title: "Mobil Uygulama", color: "bg-purple-500", ownerId: "1" },
  { id: "3", title: "Pazarlama Kampanyası", color: "bg-green-500", ownerId: "2" },
  { id: "4", title: "Ürün Geliştirme", color: "bg-orange-500", ownerId: "1" },
];

export const initialLists = [
  { id: "1", title: "Yapılacaklar", boardId: "1", order: 1 },
  { id: "2", title: "Devam Ediyor", boardId: "1", order: 2 },
  { id: "3", title: "Tamamlandı", boardId: "1", order: 3 },
  { id: "4", title: "Backlog", boardId: "2", order: 1 },
  { id: "5", title: "In Progress", boardId: "2", order: 2 },
];

export const initialCards = [
  { id: "1", title: "Ana sayfa tasarımı", description: "Responsive tasarım yapılacak", listId: "1", order: 1 },
  { id: "2", title: "Logo tasarla", description: "Modern ve minimal logo", listId: "1", order: 2 },
  { id: "3", title: "Renk paleti oluştur", description: "Brand renkleri belirle", listId: "2", order: 1 },
  { id: "4", title: "Font seçimi", description: "Web fontları araştır", listId: "2", order: 2 },
  { id: "5", title: "Wireframe hazırla", description: "Tüm sayfalar için", listId: "3", order: 1 },
  { id: "6", title: "API entegrasyonu", description: "Backend bağlantısı", listId: "4", order: 1 },
  { id: "7", title: "Login ekranı", description: "Kullanıcı girişi", listId: "5", order: 1 },
];

export const initialBoardMembers = [
  { boardId: "1", userId: "1" },
  { boardId: "1", userId: "2" },
  { boardId: "1", userId: "3" },
  { boardId: "2", userId: "1" },
  { boardId: "2", userId: "4" },
  { boardId: "3", userId: "2" },
  { boardId: "3", userId: "3" },
  { boardId: "4", userId: "1" },
];

// In-memory state management
class DataStore {
  users = [...initialUsers];
  boards = [...initialBoards];
  lists = [...initialLists];
  cards = [...initialCards];
  boardMembers = [...initialBoardMembers];
  currentUserId = "1"; // Simulated logged-in user

  // Users
  getUsers() {
    return this.users;
  }

  addUser(user) {
    const newUser = { ...user, id: Date.now().toString() };
    this.users.push(newUser);
    return newUser;
  }

  deleteUser(id) {
    this.users = this.users.filter(u => u.id !== id);
  }

  // Boards
  getBoards() {
    // Return boards where current user is owner or member
    const userBoardIds = new Set([
      ...this.boards.filter(b => b.ownerId === this.currentUserId).map(b => b.id),
      ...this.boardMembers.filter(bm => bm.userId === this.currentUserId).map(bm => bm.boardId)
    ]);
    return this.boards.filter(b => userBoardIds.has(b.id));
  }

  getBoard(id) {
    return this.boards.find(b => b.id === id);
  }

  addBoard(board) {
    const newBoard = { ...board, id: Date.now().toString() };
    this.boards.push(newBoard);
    // Add owner as member
    this.boardMembers.push({ boardId: newBoard.id, userId: board.ownerId });
    return newBoard;
  }

  updateBoard(id, updates) {
    const index = this.boards.findIndex(b => b.id === id);
    if (index !== -1) {
      this.boards[index] = { ...this.boards[index], ...updates };
      return this.boards[index];
    }
  }

  deleteBoard(id) {
    this.boards = this.boards.filter(b => b.id !== id);
    this.lists = this.lists.filter(l => l.boardId !== id);
    this.boardMembers = this.boardMembers.filter(bm => bm.boardId !== id);
  }

  // Lists
  getLists(boardId) {
    return this.lists.filter(l => l.boardId === boardId).sort((a, b) => a.order - b.order);
  }

  addList(list) {
    const newList = { ...list, id: Date.now().toString() };
    this.lists.push(newList);
    return newList;
  }

  updateList(id, updates) {
    const index = this.lists.findIndex(l => l.id === id);
    if (index !== -1) {
      this.lists[index] = { ...this.lists[index], ...updates };
      return this.lists[index];
    }
  }

  deleteList(id) {
    this.lists = this.lists.filter(l => l.id !== id);
    this.cards = this.cards.filter(c => c.listId !== id);
  }

  // Cards
  getCards(listId) {
    return this.cards.filter(c => c.listId === listId).sort((a, b) => a.order - b.order);
  }

  addCard(card) {
    const newCard = { ...card, id: Date.now().toString() };
    this.cards.push(newCard);
    return newCard;
  }

  updateCard(id, updates) {
    const index = this.cards.findIndex(c => c.id === id);
    if (index !== -1) {
      this.cards[index] = { ...this.cards[index], ...updates };
      return this.cards[index];
    }
  }

  deleteCard(id) {
    this.cards = this.cards.filter(c => c.id !== id);
  }

  moveCard(cardId, newListId) {
    const card = this.cards.find(c => c.id === cardId);
    if (card) {
      card.listId = newListId;
      const cardsInNewList = this.getCards(newListId);
      card.order = cardsInNewList.length;
    }
  }

  // Board Members
  getBoardMembers(boardId) {
    const memberUserIds = this.boardMembers
      .filter(bm => bm.boardId === boardId)
      .map(bm => bm.userId);
    return this.users.filter(u => memberUserIds.includes(u.id));
  }

  addBoardMember(boardId, userId) {
    const exists = this.boardMembers.some(
      bm => bm.boardId === boardId && bm.userId === userId
    );
    if (!exists) {
      this.boardMembers.push({ boardId, userId });
    }
  }

  removeBoardMember(boardId, userId) {
    this.boardMembers = this.boardMembers.filter(
      bm => !(bm.boardId === boardId && bm.userId === userId)
    );
  }
}

export const dataStore = new DataStore();
