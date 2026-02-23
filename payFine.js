window.PayFineView = class PayFineView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '600px';
        container.style.margin = '0 auto';

        const pendingTxStr = sessionStorage.getItem('lms_pendingReturnTx');
        if (!pendingTxStr) {
            container.innerHTML = `
                <div class="text-center mt-4">
                    <h3>No pending return transaction found.</h3>
                    <button class="btn btn-primary" onclick="app.navigate('home')">Go to home</button>
                </div>
            `;
            return container;
        }

        this.txData = JSON.parse(pendingTxStr);
        this.fineAmount = this.calculateFine(this.txData.expectedReturnDate, this.txData.actualReturnDate);

        container.innerHTML = `
            <div class="mb-4">
                <h2>Pay Fine</h2>
                <p class="text-light">Complete the return transaction</p>
            </div>
            
            <form id="pay-fine-form">
                <div class="form-group">
                    <label>Membership No</label>
                    <input type="text" class="form-control" value="${this.txData.memberId}" readonly>
                </div>
                
                <div class="form-group">
                    <label>Book Serial No (ID)</label>
                    <input type="text" class="form-control" value="${this.txData.bookId}" readonly>
                </div>

                <div class="form-group">
                    <label>Issue Date</label>
                    <input type="date" class="form-control" value="${this.txData.issueDate}" readonly>
                </div>

                <div class="form-group">
                    <label>Return Date</label>
                    <input type="date" class="form-control" value="${this.txData.actualReturnDate}" readonly>
                </div>

                <div class="form-group">
                    <label>Calculated Fine (Rs)</label>
                    <input type="number" id="fineAmount" class="form-control" value="${this.fineAmount}" readonly style="font-weight: bold; color: ${this.fineAmount > 0 ? 'var(--error-color)' : 'var(--success-color)'}">
                </div>

                ${this.fineAmount > 0 ? `
                <div class="form-group" style="background: rgba(239, 68, 68, 0.1); padding: 15px; border-radius: 8px;">
                    <label class="checkbox-label" style="font-weight: 600; color: var(--error-color);">
                        <input type="checkbox" id="finePaidCheck" required style="width: 18px; height: 18px;">
                        Fine Paid Successfully *
                    </label>
                </div>
                ` : ''}

                <div class="form-group">
                    <label>Remarks</label>
                    <textarea id="remarks" class="form-control"></textarea>
                </div>

                <div class="mt-4" style="display: flex; gap: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1">Confirm Payment & Return</button>
                    <button type="button" class="btn btn-outline" style="flex: 1" onclick="app.navigate('home')">Cancel (Keep Issued)</button>
                </div>
            </form>
        `;

        setTimeout(() => {
            document.getElementById('pay-fine-form').addEventListener('submit', (e) => this.handleSubmit(e));
        }, 0);

        return container;
    }

    calculateFine(expectedStr, actualStr) {
        const expected = new Date(expectedStr);
        const actual = new Date(actualStr);

        // Zero time parts for accurate day diff
        expected.setHours(0, 0, 0, 0);
        actual.setHours(0, 0, 0, 0);

        if (actual <= expected) return 0;

        const diffTime = Math.abs(actual - expected);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        // Assume Rs 10 per day fine
        return diffDays * 10;
    }

    handleSubmit(e) {
        e.preventDefault();

        if (this.fineAmount > 0) {
            const isPaid = document.getElementById('finePaidCheck')?.checked;
            if (!isPaid) {
                return app.showToast('Please confirm the fine is paid by checking the box.', 'error');
            }
        }

        const remarks = document.getElementById('remarks').value;

        // Update transaction
        const transactions = dataService.getTransactions();
        const txIndex = transactions.findIndex(t => t.id === this.txData.id);

        if (txIndex !== -1) {
            transactions[txIndex].status = 'returned';
            transactions[txIndex].actualReturnDate = this.txData.actualReturnDate;
            transactions[txIndex].finePaid = this.fineAmount;
            transactions[txIndex].returnRemarks = remarks;
            dataService.setData('transactions', transactions);
        }

        // Mark book as available
        const books = dataService.getBooks();
        const bookIndex = books.findIndex(b => b.id === this.txData.bookId);

        if (bookIndex !== -1) {
            books[bookIndex].available = true;
            dataService.setData('books', books);
        }

        // Clean session state
        sessionStorage.removeItem('lms_pendingReturnTx');

        app.showToast('Book returned successfully!', 'success');
        app.navigate('home');
    }
};
