window.AddBookView = class AddBookView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '500px';
        container.style.margin = '0 auto';

        container.innerHTML = `
            <div class="mb-4">
                <h2>Add Book/Movie</h2>
                <p class="text-light">Add a new item to the library</p>
            </div>
            
            <form id="add-item-form">
                <div class="form-group">
                    <label>Item Type *</label>
                    <div class="radio-group">
                        <label class="radio-label"><input type="radio" name="itemType" value="book" checked> Book</label>
                        <label class="radio-label"><input type="radio" name="itemType" value="movie"> Movie</label>
                    </div>
                </div>

                <div class="form-group">
                    <label>Name *</label>
                    <input type="text" id="itemName" class="form-control" required>
                </div>
                
                <div class="form-group" id="author-group">
                    <label>Author/Director *</label>
                    <input type="text" id="itemAuthor" class="form-control" required>
                </div>
                
                <div class="form-group">
                    <label>Date of Procurement *</label>
                    <input type="date" id="procurementDate" class="form-control" required>
                </div>

                <div class="form-group">
                    <label>Quantity/Copies *</label>
                    <input type="number" id="quantity" class="form-control" min="1" required>
                </div>

                <div class="mt-4" style="display: flex; gap: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1">Confirm</button>
                    <button type="button" class="btn btn-outline" style="flex: 1" onclick="app.navigate('home')">Cancel</button>
                </div>
            </form>
        `;

        setTimeout(() => {
            document.getElementById('add-item-form').addEventListener('submit', (e) => this.handleSubmit(e));
        }, 0);

        return container;
    }

    handleSubmit(e) {
        e.preventDefault();

        const type = document.querySelector('input[name="itemType"]:checked').value;
        const name = document.getElementById('itemName').value;
        const author = document.getElementById('itemAuthor').value;
        const procurementDate = document.getElementById('procurementDate').value;
        const quantity = parseInt(document.getElementById('quantity').value);

        if (!name || !author || !procurementDate || !quantity) {
            app.showToast('Please enter all details', 'error');
            return;
        }

        const items = dataService.getBooks();
        const prefix = type === 'book' ? 'B' : 'M';
        const newId = prefix + (items.length + 1).toString().padStart(3, '0');

        for (let i = 0; i < quantity; i++) {
            dataService.addBook({
                id: newId + (quantity > 1 ? `-${i + 1}` : ''),
                name,
                author,
                type,
                procurementDate,
                available: true
            });
        }

        app.showToast(`${type === 'book' ? 'Book' : 'Movie'} added successfully!`, 'success');
        app.navigate('home');
    }
};
