window.MasterMoviesView = class MasterMoviesView {
    render() {
        const container = document.createElement('div');
        const movies = dataService.getBooks().filter(b => b.type === 'movie');

        container.innerHTML = `
            <h2>Master List of Movies</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Director</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${movies.length ? movies.map(m => `
                            <tr>
                                <td>${m.id}</td>
                                <td>${m.name}</td>
                                <td>${m.author}</td>
                                <td>${m.available ? 'Available' : 'Issued'}</td>
                            </tr>
                        `).join('') : '<tr><td colspan="4" class="text-center">No movies found.</td></tr>'}
                    </tbody>
                </table>
            </div>
            <button class="btn btn-outline mt-4" onclick="app.navigate('home')">Back to Home</button>
        `;
        return container;
    }
};
