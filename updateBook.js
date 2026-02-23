window.UpdateBookView = class UpdateBookView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '500px';
        container.style.margin = '0 auto';

        container.innerHTML = `
            <div class="mb-4">
                <h2>Update Book/Movie</h2>
                <p class="text-light">Update existing inventory details</p>
            </div>
            
            <div class="form-group">
                <label>Item Type *</label>
                <div class="radio-group" id="type-selector">
                    <label class="radio-label"><input type="radio" name="searchType" value="book" checked> Book</label>
                    <label class="radio-label"><input type="radio" name="searchType" value="movie"> Movie</label>
                </div>
            </div>

            <div class="form-group">
                <label>Item Name *</label>
                <div style="display: flex; gap: 10px;">
                    <select id="itemSelect" class="form-control">
                        <option value="">Select an Item...</option>
                    </select>
                    <button id="searchItem" class="btn btn-secondary">Load</button>
                </div>
            </div>

            <form id="update-item-form" class="hidden">
                <div class="form-group">
                    <label>Name *</label>
                    <input type="text" id="itemName" class="form-control" required>
                </div>
                
                <div class="form-group">
                    <label>Author/Director *</label>
                    <input type="text" id="itemAuthor" class="form-control" required>
                </div>

                <div class="mt-4" style="display: flex; gap: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1">Confirm Update</button>
                    <button type="button" class="btn btn-outline" style="flex: 1" onclick="app.navigate('home')">Cancel</button>
                </div>
            </form>
        `;

        setTimeout(() => {
            this.populateSelect();

            document.querySelectorAll('input[name="searchType"]').forEach(radio => {
                radio.addEventListener('change', () => this.populateSelect());
            });

            document.getElementById('searchItem').addEventListener('click', () => this.handleSearch());
            document.getElementById('update-item-form').addEventListener('submit', (e) => this.handleSubmit(e));
        }, 0);

        return container;
    }

    populateSelect() {
        const type = document.querySelector('input[name="searchType"]:checked').value;
        const items = dataService.getBooks().filter(b => b.type === type);
        const select = document.getElementById('itemSelect');

        select.innerHTML = '<option value="">Select an Item...</option>';
        items.forEach(item => {
            select.innerHTML += `<option value="${item.id}">${item.id} - ${item.name}</option>`;
        });

        document.getElementById('update-item-form').classList.add('hidden');
        this.currentItem = null;
    }

    handleSearch() {
        const itemId = document.getElementById('itemSelect').value;
        if (!itemId) return app.showToast('Please select an item to update', 'error');

        this.currentItem = dataService.getBooks().find(b => b.id === itemId);

        if (this.currentItem) {
            document.getElementById('itemName').value = this.currentItem.name;
            document.getElementById('itemAuthor').value = this.currentItem.author;
            document.getElementById('update-item-form').classList.remove('hidden');
        }
    }

    handleSubmit(e) {
        e.preventDefault();

        if (!this.currentItem) return;

        const name = document.getElementById('itemName').value;
        const author = document.getElementById('itemAuthor').value;

        if (!name || !author) {
            return app.showToast('Please enter all details', 'error');
        }

        this.currentItem.name = name;
        this.currentItem.author = author;

        dataService.updateBook(this.currentItem);
        app.showToast('Item updated successfully', 'success');
        app.navigate('home');
    }
};
