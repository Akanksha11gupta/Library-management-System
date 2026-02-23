window.LoginView = class LoginView {
    render() {
        const container = document.createElement('div');
        container.className = 'login-container';
        container.style.maxWidth = '400px';
        container.style.margin = '40px auto';

        container.innerHTML = `
            <div class="text-center mb-4">
                <h2>Welcome Back</h2>
                <p class="text-light">Please login to your account</p>
            </div>
            <form id="login-form">
                <div class="form-group">
                    <label for="username">Username</label>
                    <input type="text" id="username" class="form-control" required placeholder="Enter username (adm / user)">
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" class="form-control" required placeholder="Enter password (adm / user)">
                </div>
                <div class="form-group mb-4">
                    <label>Role</label>
                    <div class="radio-group">
                        <label class="radio-label">
                            <input type="radio" name="role" value="user" checked> User
                        </label>
                        <label class="radio-label">
                            <input type="radio" name="role" value="admin"> Admin
                        </label>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%">Login</button>
            </form>
        `;

        // Handle form submission after DOM insertion
        setTimeout(() => {
            const form = document.getElementById('login-form');
            if (form) {
                form.addEventListener('submit', (e) => this.handleLogin(e));
            }
        }, 0);

        return container;
    }

    handleLogin(e) {
        e.preventDefault();

        const usernameInput = document.getElementById('username')?.value;
        const passwordInput = document.getElementById('password')?.value;
        const roleInput = document.querySelector('input[name="role"]:checked')?.value;

        const users = dataService.getUsers();
        const user = users.find(u => u.name === usernameInput && u.password === passwordInput && u.role === roleInput);

        if (user) {
            dataService.setCurrentUser(user);
            app.showToast('Login successful', 'success');
            app.navigate('home');
        } else {
            app.showToast('Invalid credentials or role', 'error');
        }
    }
};
