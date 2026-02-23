window.ReturnBookView = class ReturnBookView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '600px';
        container.style.margin = '0 auto';

        container.innerHTML = `
            <div class="mb-4">
                <h2>Return Book</h2>
                <p class="text-light">Process return and calculate potential fines</p>
            </div>
            
            <div class="form-group">
                <label>Book Serial No (ID) *</label>
                <div style="display: flex; gap: 10px;">
                    <input type="text" id="serialNo" class="form-control" placeholder="e.g. B001" required>
                    <button id="searchTx" class="btn btn-secondary">Load Details</button>
                </div>
            </div>

            <form id="return-book-form" class="hidden">
                <div class="form-group">
                    <label>Name of Book *</label>
                    <input type="text" id="bookName" class="form-control" readonly required>
                </div>
                
                <div class="form-group">
                    <label>Name of Author</label>
                    <input type="text" id="bookAuthor" class="form-control" readonly>
                </div>

                <div class="form-group">
                    <label>Issue Date</label>
                    <input type="date" id="issueDate" class="form-control" readonly>
                </div>

                <div class="form-group">
                    <label>Return Date *</label>
                    <p class="text-light" style="font-size: 0.8rem">Auto-populated to expected return date. Can be modified.</p>
                    <input type="date" id="returnDate" class="form-control" required>
                </div>

                <div class="mt-4" style="display: flex; gap: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1">Confirm</button>
                    <button type="button" class="btn btn-outline" style="flex: 1" onclick="app.navigate('home')">Cancel</button>
                </div>
            </form>
        `;

        setTimeout(() => {
            document.getElementById('searchTx').addEventListener('click', () => this.handleSearch());
            document.getElementById('return-book-form').addEventListener('submit', (e) => this.handleSubmit(e));
        }, 0);

        return container;
    }

    handleSearch() {
        const serialNo = document.getElementById('serialNo').value.trim().toUpperCase();
        if (!serialNo) return app.showToast('Serial No of the book is a mandatory field.', 'error');

        // Find active transaction for this book
        const txs = dataService.getTransactions();
        this.currentTx = txs.find(t => t.bookId === serialNo && t.status === 'issued');

        if (!this.currentTx) {
            app.showToast('No active issue record found for this serial number.', 'error');
            document.getElementById('return-book-form').classList.add('hidden');
            return;
        }

        const book = dataService.getBooks().find(b => b.id === serialNo);
        if (book) {
            document.getElementById('bookName').value = book.name;
            document.getElementById('bookAuthor').value = book.author;
            document.getElementById('issueDate').value = this.currentTx.issueDate;
            document.getElementById('returnDate').value = this.currentTx.expectedReturnDate;

            document.getElementById('return-book-form').classList.remove('hidden');
        }
    }

    handleSubmit(e) {
        e.preventDefault();

        if (!this.currentTx) return;

        const actualReturnDate = document.getElementById('returnDate').value;
        const issueDate = document.getElementById('issueDate').value;
        const bookName = document.getElementById('bookName').value;

        if (!actualReturnDate || !bookName) {
            return app.showToast('Please display valid details and make selection.', 'error');
        }

        if (new Date(actualReturnDate) < new Date(issueDate)) {
            return app.showToast('Return date cannot be earlier than Issue date.', 'error');
        }

        // Save transaction to pass to Pay Fine view
        sessionStorage.setItem('lms_pendingReturnTx', JSON.stringify({
            ...this.currentTx,
            actualReturnDate
        }));

        // Taking to Pay Fine page irrespective of whether fine is there or not based on requirements
        app.navigate('payFine');
    }
};
