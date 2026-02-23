window.PendingRequestsView = class PendingRequestsView {
    render() {
        const container = document.createElement('div');

        container.innerHTML = `
            <h2>Pending Issues Request</h2>
            <p class="text-light">This module is currently a placeholder for a future reservation/request system.</p>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Req ID</th>
                            <th>Item Name</th>
                            <th>Member ID</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="5" class="text-center">No pending requests found.</td></tr>
                    </tbody>
                </table>
            </div>
            <button class="btn btn-outline mt-4" onclick="app.navigate('home')">Back to Home</button>
        `;
        return container;
    }
};
