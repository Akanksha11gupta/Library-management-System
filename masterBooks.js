window.MasterBooksView = class MasterBooksView {
    render() {
        const container = document.createElement('div');
        const books = dataService.getBooks().filter(b => b.type === 'book');

        container.innerHTML = `
            <h2>Master List of Books</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${books.length ? books.map(b => `
                            <tr>
                                <td>${b.id}</td>
                                <td>${b.name}</td>
                                <td>${b.author}</td>
                                <td>${b.available ? 'Available' : 'Issued'}</td>
                            </tr>
                        `).join('') : '<tr><td colspan="4" class="text-center">No books found.</td></tr>'}
                    </tbody>
                </table>
            </div>
            <button class="btn btn-outline mt-4" onclick="app.navigate('home')">Back to Home</button>
        `;
        return container;
    }
};
