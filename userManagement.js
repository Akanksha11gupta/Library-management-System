window.UserManagementView = class UserManagementView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '500px';
        container.style.margin = '0 auto';

        container.innerHTML = `
            <div class="mb-4">
                <h2>User Management</h2>
                <p class="text-light">Manage system users</p>
            </div>
            
            <form id="user-mgmt-form">
                <div class="form-group">
                    <label>Action *</label>
                    <div class="radio-group">
                        <label class="radio-label"><input type="radio" name="userAction" value="new" checked> New User</label>
                        <label class="radio-label"><input type="radio" name="userAction" value="existing"> Existing User</label>
                    </div>
                </div>

                <div class="form-group">
                    <label>Name *</label>
                    <input type="text" id="userName" class="form-control" required placeholder="Full Name">
                </div>
                
                <div id="new-user-fields">
                    <div class="form-group">
                        <label>Role</label>
                        <select id="userRole" class="form-control">
                            <option value="user">Regular User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Password *</label>
                        <input type="password" id="userPass" class="form-control">
                    </div>
                </div>

                <div class="mt-4" style="display: flex; gap: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1">Confirm</button>
                    <button type="button" class="btn btn-outline" style="flex: 1" onclick="app.navigate('home')">Cancel</button>
                </div>
            </form>
        `;

        setTimeout(() => {
            const actionRadios = document.querySelectorAll('input[name="userAction"]');
            actionRadios.forEach(radio => {
                radio.addEventListener('change', (e) => {
                    const extraFields = document.getElementById('new-user-fields');
                    const passInput = document.getElementById('userPass');
                    if (e.target.value === 'existing') {
                        extraFields.classList.add('hidden');
                        passInput.removeAttribute('required');
                    } else {
                        extraFields.classList.remove('hidden');
                        passInput.setAttribute('required', 'true');
                    }
                });
            });

            document.getElementById('user-mgmt-form').addEventListener('submit', (e) => this.handleSubmit(e));
        }, 0);

        return container;
    }

    handleSubmit(e) {
        e.preventDefault();

        const action = document.querySelector('input[name="userAction"]:checked').value;
        const name = document.getElementById('userName').value;

        if (!name) {
            return app.showToast('Name is mandatory', 'error');
        }

        const users = dataService.getUsers();

        if (action === 'new') {
            const role = document.getElementById('userRole').value;
            const password = document.getElementById('userPass').value;

            if (!password) return app.showToast('Password is required for new users', 'error');

            if (users.some(u => u.name === name)) {
                return app.showToast('User already exists', 'error');
            }

            const newUser = {
                id: (users.length + 1).toString(),
                name,
                role,
                password
            };

            users.push(newUser);
            dataService.setData('users', users);
            app.showToast('User created successfully', 'success');

        } else {
            // "Existing User" logic (e.g. updating name or dummy operation based on reqs)
            const user = users.find(u => u.name === name);
            if (!user) {
                return app.showToast('User not found', 'error');
            }
            app.showToast('User validated', 'success');
        }

        app.navigate('home');
    }
};
