window.BookAvailableView = class BookAvailableView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '600px';
        container.style.margin = '0 auto';

        container.innerHTML = `
            <div class="mb-4">
                <h2>Is Book Available?</h2>
                <p class="text-light">Search for books by Title or Author to check availability.</p>
            </div>
            
            <form id="book-search-form">
                <div class="form-group">
                    <label>Search Book/Movie *</label>
                    <div style="display: flex; gap: 10px;">
                        <input type="text" id="searchQuery" class="form-control" placeholder="Enter title or author..." required>
                        <button type="submit" class="btn btn-primary">Search</button>
                    </div>
                    <span id="search-error" class="error-msg hidden">Please enter a valid selection to search.</span>
                </div>
            </form>

            <div class="mt-4" style="display: flex; gap: 10px; justify-content: center;">
                <button type="button" class="btn btn-outline" onclick="app.navigate('home')">Back to home</button>
                <button type="button" class="btn btn-secondary" onclick="app.navigate('bookIssue')" title="Jump to Issue Menu">Issue Book</button>
                <button type="button" class="btn btn-secondary" onclick="app.navigate('returnBook')" title="Jump to Return Menu">Return Book</button>
            </div>
        `;

        setTimeout(() => {
            document.getElementById('book-search-form').addEventListener('submit', (e) => this.handleSearch(e));
        }, 0);

        return container;
    }

    handleSearch(e) {
        e.preventDefault();

        const query = document.getElementById('searchQuery').value.trim().toLowerCase();
        const errorSpan = document.getElementById('search-error');

        if (!query) {
            errorSpan.classList.remove('hidden');
            return;
        }

        errorSpan.classList.add('hidden');

        // Pass query to search results via localStorage temporal variable or URL param.
        // For simplicity in a hash router, we can store it in localStorage temporal state.
        sessionStorage.setItem('lms_searchQuery', query);
        app.navigate('searchResults');
    }
};
