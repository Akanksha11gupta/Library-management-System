window.ReportshomeView = class ReportshomeView {
    render() {
        const container = document.createElement('div');
        container.className = 'home-container';

        container.innerHTML = `
            <div class="mb-4">
                <h2>Reports Menu</h2>
                <p>Select a report to view.</p>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;">
                <div class="home-card" style="padding: 20px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.5); cursor: pointer;" onclick="app.navigate('activeIssues')">
                    <h3>Active Issues</h3>
                </div>
                <div class="home-card" style="padding: 20px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.5); cursor: pointer;" onclick="app.navigate('masterMemberships')">
                    <h3>Master List of Memberships</h3>
                </div>
                <div class="home-card" style="padding: 20px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.5); cursor: pointer;" onclick="app.navigate('masterMovies')">
                    <h3>Master List of Movies</h3>
                </div>
                <div class="home-card" style="padding: 20px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.5); cursor: pointer;" onclick="app.navigate('masterBooks')">
                    <h3>Master List of Books</h3>
                </div>
                <div class="home-card" style="padding: 20px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.5); cursor: pointer;" onclick="app.navigate('overdueReturns')">
                    <h3>Overdue Returns</h3>
                </div>
                <div class="home-card" style="padding: 20px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.5); cursor: pointer;" onclick="app.navigate('pendingRequests')">
                    <h3>Pending Issues Request</h3>
                </div>
            </div>
            
            <button class="btn btn-outline mt-4" onclick="app.navigate('home')">Back to Home</button>
        `;
        return container;
    }
};
