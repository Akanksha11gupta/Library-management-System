// Initial Mock Data
const initialUsers = [
    { id: '1', name: 'adm', role: 'admin', password: 'adm' },
    { id: '2', name: 'user', role: 'user', password: 'user' }
];

const initialBooks = [
    { id: 'B001', name: 'The Great Gatsby', author: 'F. Scott Fitzgerald', type: 'book', available: true },
    { id: 'B002', name: '1984', author: 'George Orwell', type: 'book', available: true },
    { id: 'M001', name: 'The Matrix', author: 'Wachowskis', type: 'movie', available: true }
];

const initialMemberships = [];
const initialTransactions = [];

class DataService {
    constructor() {
        this.init();
    }

    init() {
        const CURRENT_VERSION = '1.1'; // Increment this to force reset data
        const storedVersion = localStorage.getItem('lms_version');

        if (!localStorage.getItem('lms_users') || storedVersion !== CURRENT_VERSION) {
            localStorage.setItem('lms_users', JSON.stringify(initialUsers));
            localStorage.setItem('lms_version', CURRENT_VERSION);
        }
        if (!localStorage.getItem('lms_books')) {
            localStorage.setItem('lms_books', JSON.stringify(initialBooks));
        }
        if (!localStorage.getItem('lms_memberships')) {
            localStorage.setItem('lms_memberships', JSON.stringify(initialMemberships));
        }
        if (!localStorage.getItem('lms_transactions')) {
            localStorage.setItem('lms_transactions', JSON.stringify(initialTransactions));
        }
        if (!localStorage.getItem('lms_currentUser')) {
            localStorage.setItem('lms_currentUser', JSON.stringify(null));
        }
    }

    // Generic Getters/Setters
    getData(key) {
        return JSON.parse(localStorage.getItem(`lms_${key}`)) || [];
    }

    setData(key, data) {
        localStorage.setItem(`lms_${key}`, JSON.stringify(data));
    }

    // User Operations
    getUsers() { return this.getData('users'); }
    getCurrentUser() { return JSON.parse(localStorage.getItem('lms_currentUser')); }
    setCurrentUser(user) { localStorage.setItem('lms_currentUser', JSON.stringify(user)); }
    logoutUser() { this.setCurrentUser(null); }

    // Book Operations
    getBooks() { return this.getData('books'); }
    addBook(book) {
        const books = this.getBooks();
        books.push(book);
        this.setData('books', books);
    }
    updateBook(updatedBook) {
        const books = this.getBooks();
        const index = books.findIndex(b => b.id === updatedBook.id);
        if (index !== -1) {
            books[index] = updatedBook;
            this.setData('books', books);
        }
    }

    // Membership Operations
    getMemberships() { return this.getData('memberships'); }
    addMembership(membership) {
        const memberships = this.getMemberships();
        memberships.push(membership);
        this.setData('memberships', memberships);
    }
    updateMembership(updatedMembership) {
        let memberships = this.getMemberships();
        const index = memberships.findIndex(m => m.id === updatedMembership.id);
        if (index !== -1) {
            memberships[index] = updatedMembership;
            this.setData('memberships', memberships);
        }
    }

    // Transaction Operations
    getTransactions() { return this.getData('transactions'); }
    addTransaction(transaction) {
        const transactions = this.getTransactions();
        transactions.push(transaction);
        this.setData('transactions', transactions);
    }
    updateTransaction(updatedTx) {
        let transactions = this.getTransactions();
        const index = transactions.findIndex(t => t.id === updatedTx.id);
        if (index !== -1) {
            transactions[index] = updatedTx;
            this.setData('transactions', transactions);
        }
    }
}

// Global instance
const dataService = new DataService();
