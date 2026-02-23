window.UpdateMembershipView = class UpdateMembershipView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '500px';
        container.style.margin = '0 auto';

        container.innerHTML = `
            <div class="mb-4">
                <h2>Update Membership</h2>
                <p class="text-light">Extend or Cancel Membership</p>
            </div>
            
            <div class="form-group">
                <label>Membership Number *</label>
                <div style="display: flex; gap: 10px;">
                    <input type="text" id="memberId" class="form-control" placeholder="e.g. M001" required>
                    <button id="searchMember" class="btn btn-secondary">Search</button>
                </div>
            </div>

            <form id="update-membership-form" class="hidden">
                <div class="form-group">
                    <label>First Name</label>
                    <input type="text" id="fname" class="form-control" readonly>
                </div>
                <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" id="lname" class="form-control" readonly>
                </div>
                
                <div class="form-group">
                    <label>Action</label>
                    <div class="radio-group">
                        <label class="radio-label"><input type="radio" name="action" value="extend" checked> Extend</label>
                        <label class="radio-label"><input type="radio" name="action" value="cancel"> Cancel</label>
                    </div>
                </div>

                <div class="form-group" id="extend-duration-group">
                    <label>Extend By</label>
                    <div class="radio-group">
                        <label class="radio-label"><input type="radio" name="duration" value="6" checked> 6 Months</label>
                        <label class="radio-label"><input type="radio" name="duration" value="12"> 1 Year</label>
                        <label class="radio-label"><input type="radio" name="duration" value="24"> 2 Years</label>
                    </div>
                </div>

                <div class="mt-4" style="display: flex; gap: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1">Confirm</button>
                    <button type="button" class="btn btn-outline" style="flex: 1" onclick="app.navigate('home')">Cancel</button>
                </div>
            </form>
        `;

        setTimeout(() => {
            document.getElementById('searchMember').addEventListener('click', () => this.handleSearch());

            const actionRadios = document.querySelectorAll('input[name="action"]');
            actionRadios.forEach(radio => {
                radio.addEventListener('change', (e) => {
                    const group = document.getElementById('extend-duration-group');
                    if (e.target.value === 'cancel') {
                        group.classList.add('hidden');
                    } else {
                        group.classList.remove('hidden');
                    }
                });
            });

            document.getElementById('update-membership-form').addEventListener('submit', (e) => this.handleSubmit(e));
        }, 0);

        return container;
    }

    handleSearch() {
        const memberId = document.getElementById('memberId').value.trim().toUpperCase();
        if (!memberId) return app.showToast('Please enter a Membership ID', 'error');

        const memberships = dataService.getMemberships();
        this.currentMember = memberships.find(m => m.id === memberId);

        if (this.currentMember) {
            document.getElementById('fname').value = this.currentMember.fname;
            document.getElementById('lname').value = this.currentMember.lname;
            document.getElementById('update-membership-form').classList.remove('hidden');
        } else {
            app.showToast('Membership not found', 'error');
            document.getElementById('update-membership-form').classList.add('hidden');
        }
    }

    handleSubmit(e) {
        e.preventDefault();

        if (!this.currentMember) return;

        const action = document.querySelector('input[name="action"]:checked').value;

        if (action === 'cancel') {
            this.currentMember.active = false;
        } else {
            const duration = document.querySelector('input[name="duration"]:checked').value;
            const currentEndDate = new Date(this.currentMember.endDate);
            currentEndDate.setMonth(currentEndDate.getMonth() + parseInt(duration));
            this.currentMember.endDate = currentEndDate.toISOString();
            this.currentMember.active = true;
        }

        dataService.updateMembership(this.currentMember);
        app.showToast(`Membership ${action === 'cancel' ? 'cancelled' : 'extended'} successfully`, 'success');
        app.navigate('home');
    }
};
