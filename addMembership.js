window.AddMembershipView = class AddMembershipView {
    render() {
        const container = document.createElement('div');
        container.className = 'form-container';
        container.style.maxWidth = '500px';
        container.style.margin = '0 auto';

        container.innerHTML = `
            <div class="mb-4">
                <h2>Add Membership</h2>
                <p class="text-light">Register a new member</p>
            </div>
            <form id="add-membership-form">
                <div class="form-group">
                    <label>First Name *</label>
                    <input type="text" id="fname" class="form-control" required>
                </div>
                <div class="form-group">
                    <label>Last Name *</label>
                    <input type="text" id="lname" class="form-control" required>
                </div>
                <div class="form-group">
                    <label>Contact Number *</label>
                    <input type="tel" id="contact" class="form-control" required>
                </div>
                <div class="form-group">
                    <label>Contact Address *</label>
                    <textarea id="address" class="form-control" required></textarea>
                </div>
                <div class="form-group">
                    <label>Aadhar Card No *</label>
                    <input type="text" id="aadhar" class="form-control" required>
                </div>
                
                <div class="form-group">
                    <label>Membership Duration *</label>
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
            document.getElementById('add-membership-form').addEventListener('submit', (e) => this.handleSubmit(e));
        }, 0);

        return container;
    }

    handleSubmit(e) {
        e.preventDefault();

        const fname = document.getElementById('fname').value;
        const lname = document.getElementById('lname').value;
        const duration = document.querySelector('input[name="duration"]:checked').value;

        // Generate ID
        const memberships = dataService.getMemberships();
        const newId = 'M' + (memberships.length + 1).toString().padStart(3, '0');

        const startDate = new Date();
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + parseInt(duration));

        dataService.addMembership({
            id: newId,
            fname,
            lname,
            duration,
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
            active: true
        });

        app.showToast(`Membership created successfully. ID: ${newId}`, 'success');
        app.navigate('home');
    }
};
