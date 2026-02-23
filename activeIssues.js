window.ActiveIssuesView = class ActiveIssuesView {
    render() {
        const container = document.createElement('div');
        const transactions = dataService.getTransactions().filter(t => t.status === 'issued');

        container.innerHTML = `
            <h2>Active Issues</h2>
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
                        ${transactions.length ? transactions.map(t => `
                            <tr>
                                <td>${t.bookId}</td>
                                <td>${t.memberId}</td>
                                <td>${t.issueDate}</td>
                                <td>${t.expectedReturnDate}</td>
                            </tr>
                        `).join('') : '<tr><td colspan="4" class="text-center">No active issues found.</td></tr>'}
                    </tbody>
                </table>
            </div>
            <button class="btn btn-outline mt-4" onclick="app.navigate('home')">Back to Home</button>
        `;
        return container;
    }
};
