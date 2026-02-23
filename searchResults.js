window.SearchResultsView = class SearchResultsView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '800px';
        container.style.margin = '0 auto';

        const query = sessionStorage.getItem('lms_searchQuery') || '';

        container.innerHTML = `
            <div class="mb-4" style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h2>Search Results</h2>
                    <p class="text-light">Showing results for "${query}"</p>
                </div>
                <button class="btn btn-outline" onclick="app.navigate('bookAvailable')">Back to Search</button>
            </div>
            
            <div id="results-table-container">
                <!-- Table injected here -->
            </div>

            <div class="mt-4" style="text-align: right;">
                <button id="proceed-issue-btn" class="btn btn-primary hidden">Proceed to Issue</button>
            </div>
        `;

        setTimeout(() => this.populateResults(query), 0);

        return container;
    }

    populateResults(query) {
        const books = dataService.getBooks();

        const results = books.filter(b =>
            b.name.toLowerCase().includes(query) ||
            b.author.toLowerCase().includes(query)
        );

        const container = document.getElementById('results-table-container');

        if (results.length === 0) {
            container.innerHTML = `<p class="text-center text-light mt-4">No results found.</p>`;
            return;
        }

        let tableHtml = `
            <table>
                <thead>
                    <tr>
                        <th>Item ID</th>
                        <th>Name</th>
                        <th>Author</th>
                        <th>Type</th>
                        <th>Available</th>
                        <th>Select</th>
                    </tr>
                </thead>
                <tbody>
        `;

        results.forEach(item => {
            const availText = item.available ? '<span style="color: var(--success-color)">Yes</span>' : '<span style="color: var(--error-color)">No</span>';
            const radioDisabled = !item.available ? 'disabled' : '';
            tableHtml += `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.name}</td>
                    <td>${item.author}</td>
                    <td><span style="text-transform: capitalize">${item.type}</span></td>
                    <td>${availText}</td>
                    <td>
                        <input type="radio" name="selectedBook" value="${item.id}" ${radioDisabled} style="cursor: pointer;">
                    </td>
                </tr>
            `;
        });

        tableHtml += `</tbody></table>`;
        container.innerHTML = tableHtml;

        // Add event listeners to radios
        const radios = document.querySelectorAll('input[name="selectedBook"]');
        const proceedBtn = document.getElementById('proceed-issue-btn');

        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                sessionStorage.setItem('lms_selectedBookId', e.target.value);
                proceedBtn.classList.remove('hidden');
            });
        });

        proceedBtn.addEventListener('click', () => {
            // To pass selection to issue screen
            app.navigate('bookIssue');
        });
    }
};
