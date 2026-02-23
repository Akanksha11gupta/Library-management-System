window.OverdueReturnsView = class OverdueReturnsView {
    render() {
        const container = document.createElement('div');
        const today = new Date();
        const overdue = dataService.getTransactions().filter(t =>
            t.status === 'issued' && new Date(t.expectedReturnDate) < today
        );

        container.innerHTML = `
            <h2>Overdue Returns</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Book ID</th>
                            <th>Member ID</th>
                            <th>Issue Date</th>
                            <th>Expected Return</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${overdue.length ? overdue.map(t => `
                            <tr>
                                <td>${t.bookId}</td>
                                <td>${t.memberId}</td>
                                <td>${t.issueDate}</td>
                                <td style="color: var(--error-color); font-weight: bold;">${t.expectedReturnDate}</td>
                            </tr>
                        `).join('') : '<tr><td colspan="4" class="text-center">No overdue returns found.</td></tr>'}
                    </tbody>
                </table>
            </div>
            <button class="btn btn-outline mt-4" onclick="app.navigate('home')">Back to Home</button>
        `;
        return container;
    }
};
