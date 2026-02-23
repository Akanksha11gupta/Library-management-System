window.BookIssueView = class BookIssueView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '600px';
        container.style.margin = '0 auto';

        const preSelectedBookId = sessionStorage.getItem('lms_selectedBookId') || '';

        container.innerHTML = `
            <div class="mb-4">
                <h2>Issue Book</h2>
                <p class="text-light">Select a book and issue to a member</p>
            </div>
            
            <form id="issue-book-form">
                <div class="form-group">
                    <label>Membership No *</label>
                    <input type="text" id="memberId" class="form-control" placeholder="e.g. M001" required>
                </div>

                <div class="form-group">
                    <label>Name of Book *</label>
                    <select id="bookSelect" class="form-control" required>
                        <option value="">Select a Book...</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label>Name of Author</label>
                    <input type="text" id="bookAuthor" class="form-control" readonly>
                </div>

                <div class="form-group">
                    <label>Issue Date *</label>
                    <input type="date" id="issueDate" class="form-control" required>
                </div>

                <div class="form-group">
                    <label>Return Date *</label>
                    <input type="date" id="returnDate" class="form-control" required>
                </div>
                
                <div class="form-group">
                    <label>Remarks</label>
                    <textarea id="remarks" class="form-control"></textarea>
                </div>

                <div class="mt-4" style="display: flex; gap: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1">Confirm Issue</button>
                    <button type="button" class="btn btn-outline" style="flex: 1" onclick="app.navigate('bookAvailable')">Cancel</button>
                </div>
            </form>
        `;

        setTimeout(() => {
            this.populateBooks(preSelectedBookId);
            this.setupDates();

            document.getElementById('bookSelect').addEventListener('change', (e) => this.handleBookSelection(e.target.value));
            document.getElementById('issueDate').addEventListener('change', () => this.validateAndAdjustDates());
            document.getElementById('returnDate').addEventListener('change', () => this.validateAndAdjustDates(true));
            document.getElementById('issue-book-form').addEventListener('submit', (e) => this.handleSubmit(e));
        }, 0);

        return container;
    }

    populateBooks(preSelected) {
        const availableBooks = dataService.getBooks().filter(b => b.available);
        const select = document.getElementById('bookSelect');

        availableBooks.forEach(book => {
            select.innerHTML += `<option value="${book.id}">${book.name} (${book.id})</option>`;
        });

        if (preSelected) {
            select.value = preSelected;
            this.handleBookSelection(preSelected);
            sessionStorage.removeItem('lms_selectedBookId');
        }
    }

    handleBookSelection(bookId) {
        if (!bookId) {
            document.getElementById('bookAuthor').value = '';
            return;
        }
        const book = dataService.getBooks().find(b => b.id === bookId);
        if (book) {
            document.getElementById('bookAuthor').value = book.author;
        }
    }

    getTodayString() {
        const today = new Date();
        return today.toISOString().split('T')[0];
    }

    setupDates() {
        const todayStr = this.getTodayString();

        const issueInput = document.getElementById('issueDate');
        issueInput.value = todayStr;
        issueInput.min = todayStr; // Cannot be lesser than today

        const returnInput = document.getElementById('returnDate');
        const returnDate = new Date();
        returnDate.setDate(returnDate.getDate() + 15);
        returnInput.value = returnDate.toISOString().split('T')[0];
    }

    validateAndAdjustDates(isReturnDateChanged = false) {
        const issueInput = document.getElementById('issueDate');
        const returnInput = document.getElementById('returnDate');

        const issueDate = new Date(issueInput.value);
        const today = new Date(this.getTodayString());

        if (issueDate < today) {
            app.showToast('Issue date cannot be earlier than today.', 'error');
            issueInput.value = this.getTodayString();
            this.setupDates();
            return;
        }

        const maxReturnDate = new Date(issueDate);
        maxReturnDate.setDate(maxReturnDate.getDate() + 15);

        if (!isReturnDateChanged) {
            // Auto-adjust return date ahead by 15 days if issue date changes
            returnInput.value = maxReturnDate.toISOString().split('T')[0];
        } else {
            // If user manually changed return date
            const selectedReturn = new Date(returnInput.value);
            if (selectedReturn > maxReturnDate) {
                app.showToast('Return date cannot be greater than 15 days from issue date.', 'error');
                returnInput.value = maxReturnDate.toISOString().split('T')[0];
            } else if (selectedReturn < issueDate) {
                app.showToast('Return date cannot be earlier than issue date.', 'error');
                returnInput.value = maxReturnDate.toISOString().split('T')[0];
            }
        }
    }

    handleSubmit(e) {
        e.preventDefault();

        const memberId = document.getElementById('memberId').value;
        const bookId = document.getElementById('bookSelect').value;
        const issueDate = document.getElementById('issueDate').value;
        const returnDate = document.getElementById('returnDate').value;
        const remarks = document.getElementById('remarks').value;

        if (!memberId || !bookId || !issueDate || !returnDate) {
            return app.showToast('Please make a valid selection and fill all mandatory details.', 'error');
        }

        // Create transaction
        const transactions = dataService.getTransactions();
        const txId = 'TX' + Date.now();

        dataService.addTransaction({
            id: txId,
            memberId,
            bookId,
            issueDate,
            expectedReturnDate: returnDate,
            remarks,
            status: 'issued'
        });

        // Mark book as unavailable
        const book = dataService.getBooks().find(b => b.id === bookId);
        book.available = false;
        dataService.updateBook(book);

        app.showToast('Book issued successfully', 'success');
        app.navigate('home');
    }
};
