class App {
    constructor() {
        this.contentDiv = document.getElementById('app-content');
        this.mainHeader = document.getElementById('main-header');
        this.mainNav = document.getElementById('main-nav');
        this.userDisplay = document.getElementById('user-display');

        // Define routes
        this.routes = {
            login: () => this.renderView(window.LoginView),
            home: () => this.renderView(window.HomeView),

            // Maintenance
            addMembership: () => this.renderView(window.AddMembershipView),
            updateMembership: () => this.renderView(window.UpdateMembershipView),
            addBook: () => this.renderView(window.AddBookView),
            updateBook: () => this.renderView(window.UpdateBookView),
            userManagement: () => this.renderView(window.UserManagementView),

            // Transactions
            bookAvailable: () => this.renderView(window.BookAvailableView),
            searchResults: () => this.renderView(window.SearchResultsView),
            bookIssue: () => this.renderView(window.BookIssueView),
            returnBook: () => this.renderView(window.ReturnBookView),
            payFine: () => this.renderView(window.PayFineView),

            // Reports
            reports: () => this.renderView(window.ReportsDashboardView),
            activeIssues: () => this.renderView(window.ActiveIssuesView),
            masterMemberships: () => this.renderView(window.MasterMembershipsView),
            masterMovies: () => this.renderView(window.MasterMoviesView),
            masterBooks: () => this.renderView(window.MasterBooksView),
            overdueReturns: () => this.renderView(window.OverdueReturnsView),
            pendingRequests: () => this.renderView(window.PendingRequestsView)
        };

        this.init();
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute();
    }

    handleRoute() {
        const hash = window.location.hash.substring(1) || 'login';

        // Auto-redirect to login if not authenticated
        const currentUser = dataService.getCurrentUser();
        if (!currentUser && hash !== 'login') {
            this.navigate('login');
            return;
        }

        // Auto-redirect to dashboard if authenticated and trying to access login
        if (currentUser && hash === 'login') {
            this.navigate('home');
            return;
        }

        this.updateHeader(currentUser);

        const routeHandler = this.routes[hash];
        if (routeHandler) {
            routeHandler();
            this.updateNavActiveState(hash);
        } else {
            // Fallback
            this.navigate(currentUser ? 'home' : 'login');
        }
    }

    navigate(route) {
        window.location.hash = route;
    }

    renderView(viewClass) {
        if (!viewClass) {
            this.contentDiv.innerHTML = '<div class="text-center mt-4"><h3>Module not loaded</h3><button class="btn btn-primary" onclick="app.navigate(\'home\')">Go Back</button></div>';
            return;
        }

        // Clear current content
        this.contentDiv.innerHTML = '';

        // Instantiate and render new view
        const viewInstance = new viewClass();
        this.contentDiv.appendChild(viewInstance.render());

        if (typeof viewInstance.onMount === 'function') {
            viewInstance.onMount();
        }
    }

    updateHeader(user) {
        if (user) {
            this.mainHeader.classList.remove('hidden');
            this.userDisplay.textContent = `Welcome, ${user.name}`;
            this.buildNavigation(user.role);
        } else {
            this.mainHeader.classList.add('hidden');
        }
    }

    buildNavigation(role) {
        let navHtml = `<a href="#home" data-route="home">Home</a>`;

        if (role === 'admin') {
            navHtml += `
                <a href="#addMembership" data-route="addMembership">Maintenance</a>
            `;
        }

        navHtml += `
            <a href="#reports" data-route="reports">Reports</a>
            <a href="#bookAvailable" data-route="bookAvailable">Transactions</a>
        `;

        this.mainNav.innerHTML = navHtml;
    }

    updateNavActiveState(currentHash) {
        const links = this.mainNav.querySelectorAll('a');
        links.forEach(link => {
            link.classList.remove('active');
            // Basic matching logic: if the current route starts with the link's href or data-route roughly matching sections
            if (currentHash === link.dataset.route ||
                (currentHash && link.dataset.route === 'addMembership' && currentHash.includes('Membership') || currentHash.includes('Book') || currentHash.includes('UserManagement') && !currentHash.includes('Available') && !currentHash.includes('Issue') && !currentHash.includes('Return') && !currentHash.includes('Fine')) ||
                (currentHash && link.dataset.route === 'bookAvailable' && (currentHash.includes('Available') || currentHash.includes('Results') || currentHash.includes('Issue') || currentHash.includes('Return') || currentHash.includes('Fine')))
            ) {

                // More precise setting: exact match is preferred
                if (currentHash === link.dataset.route) link.classList.add('active');
            }
        });

        // Fallback precise matching
        const exactMatch = this.mainNav.querySelector(`a[data-route="${currentHash}"]`);
        if (exactMatch) exactMatch.classList.add('active');
    }

    logout() {
        dataService.logoutUser();
        this.navigate('login');
    }

    showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease-in reverse forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
