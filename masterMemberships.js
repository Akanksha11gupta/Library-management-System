window.MasterMembershipsView = class MasterMembershipsView {
    render() {
        const container = document.createElement('div');
        const memberships = dataService.getMemberships();

        container.innerHTML = `
            <h2>Master List of Memberships</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Duration</th>
                            <th>End Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${memberships.length ? memberships.map(m => `
                            <tr>
                                <td>${m.id}</td>
                                <td>${m.fname} ${m.lname}</td>
                                <td>${m.duration} Months</td>
                                <td>${new Date(m.endDate).toLocaleDateString()}</td>
                                <td>${m.active ? 'Active' : 'Cancelled'}</td>
                            </tr>
                        `).join('') : '<tr><td colspan="5" class="text-center">No memberships found.</td></tr>'}
                    </tbody>
                </table>
            </div>
            <button class="btn btn-outline mt-4" onclick="app.navigate('home')">Back to Home</button>
        `;
        return container;
    }
};
