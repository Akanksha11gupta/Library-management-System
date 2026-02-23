window.HomeView = class HomeView {
    constructor() {
        this.user = dataService.getCurrentUser();
    }

    render() {
        const container = document.createElement('div');
        container.className = 'home-container';

        const isAdmin = this.user.role === 'admin';

        let html = `
            <div class="page-header" style="display: flex; justify-content: space-between; border-bottom: 2px solid #000; padding-bottom: 5px; margin-bottom: 10px;">
                <span style="font-size: 1.2rem; font-weight: bold;">Chart</span>
                <span style="font-size: 1.2rem; font-weight: bold;">${isAdmin ? 'Admin Home Page' : 'Home Page'}</span>
                ${isAdmin ? '' : '<span onclick="window.history.back()" style="cursor: pointer; font-weight: bold;">Back</span>'}
            </div>

            <div class="nav-links" style="display: flex; justify-content: space-between; font-weight: bold; font-size: 1.1rem; border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 20px;">
                ${isAdmin ? '<span onclick="app.navigate(\'addMembership\')" style="cursor: pointer;">Maintenance</span>' : ''}
                <span onclick="app.navigate('reports')" style="cursor: pointer;">Reports</span>
                <span onclick="app.navigate('bookAvailable')" style="cursor: pointer;">Transactions</span>
            </div>

            <div class="product-details-section" style="text-align: center; margin-bottom: 10px;">
                <h3 style="margin: 0; font-size: 1.2rem; font-weight: bold; border-bottom: 1px solid #ccc; display: inline-block; padding: 0 50px;">Product Details</h3>
            </div>

            <table style="width: 100%; border-collapse: collapse; border: 1px solid #000;">
                <thead>
                    <tr>
                        <th style="border: 1px solid #000; padding: 5px; text-align: left;">Code No From</th>
                        <th style="border: 1px solid #000; padding: 5px; text-align: left;">Code No To</th>
                        <th style="border: 1px solid #000; padding: 5px; text-align: left;">Category</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="border: 1px solid #000; padding: 5px;">SC(B/M)000001</td>
                        <td style="border: 1px solid #000; padding: 5px;">SC(B/M)000004</td>
                        <td style="border: 1px solid #000; padding: 5px;">Science</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #000; padding: 5px;">EC(B/M)000001</td>
                        <td style="border: 1px solid #000; padding: 5px;">EC(B/M)000004</td>
                        <td style="border: 1px solid #000; padding: 5px;">Economics</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #000; padding: 5px;">FC(B/M)000001</td>
                        <td style="border: 1px solid #000; padding: 5px;">FC(B/M)000004</td>
                        <td style="border: 1px solid #000; padding: 5px;">Fiction</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #000; padding: 5px;">CH(B/M)000001</td>
                        <td style="border: 1px solid #000; padding: 5px;">CH(B/M)000004</td>
                        <td style="border: 1px solid #000; padding: 5px;">Children</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #000; padding: 5px;">PD(B/M)000001</td>
                        <td style="border: 1px solid #000; padding: 5px;">PD(B/M)000004</td>
                        <td style="border: 1px solid #000; padding: 5px;">Personal Development</td>
                    </tr>
                </tbody>
            </table>
            
            ${isAdmin ? '' : `
                <div style="text-align: right; margin-top: 20px;">
                    <span onclick="app.logout()" style="cursor: pointer; font-weight: bold; border-bottom: 2px solid #000;">Log Out</span>
                </div>
            `}
        `;

        container.innerHTML = html;
        return container;
    }
};
