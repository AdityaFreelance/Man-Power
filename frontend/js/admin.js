document.addEventListener('DOMContentLoaded', () => {
    loadDashboardData();
});

async function loadDashboardData() {
    try {
        // Fetch all necessary data in parallel
        const [usersRes, vendorsRes, bookingsRes] = await Promise.all([
            fetch('http://localhost:3000/api/users'),
            fetch('http://localhost:3000/api/vendors'),
            fetch('http://localhost:3000/api/bookings')
        ]);

        const users = await usersRes.json();
        const vendors = await vendorsRes.json();
        const bookings = await bookingsRes.json();

        // Update KPIs
        document.getElementById('total-users').textContent = users.length;
        document.getElementById('total-vendors').textContent = vendors.length;
        document.getElementById('total-bookings').textContent = bookings.length;
        document.getElementById('pending-approvals').textContent = vendors.filter(v => v.status === 'pending').length;

        // Populate Vendor Management Table
        const vendorsTableBody = document.getElementById('vendors-table-body');
        vendorsTableBody.innerHTML = '';
        vendors.forEach(vendor => {
            const row = `
                <tr>
                    <td>${vendor.id}</td>
                    <td>${vendor.businessName}</td>
                    <td>${vendor.category}</td>
                    <td><span class="badge bg-${vendor.status === 'approved' ? 'success' : 'warning'}">${vendor.status}</span></td>
                    <td>
                        ${vendor.status === 'pending' ? `<button class="btn btn-sm btn-success" onclick="approveVendor(${vendor.id})">Approve</button>` : ''}
                        <button class="btn btn-sm btn-danger" onclick="rejectVendor(${vendor.id})">Reject</button>
                    </td>
                </tr>
            `;
            vendorsTableBody.innerHTML += row;
        });

        // Initialize Charts
        renderBookingsChart(bookings);
        renderEarningsChart(bookings);

    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

function renderBookingsChart(bookings) {
    const ctx = document.getElementById('bookings-chart').getContext('2d');
    const bookingsByMonth = {};

    bookings.forEach(booking => {
        const month = new Date(booking.dates[0]).toLocaleString('default', { month: 'long' });
        bookingsByMonth[month] = (bookingsByMonth[month] || 0) + 1;
    });

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(bookingsByMonth),
            datasets: [{
                label: '# of Bookings',
                data: Object.values(bookingsByMonth),
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function renderEarningsChart(bookings) {
    const ctx = document.getElementById('earnings-chart').getContext('2d');
    const earningsByMonth = {};
     const commissionRate = 0.1; // 10% commission

    bookings.forEach(booking => {
        if(booking.status === 'confirmed') {
            const month = new Date(booking.dates[0]).toLocaleString('default', { month: 'long' });
            const commission = booking.amount * commissionRate;
            earningsByMonth[month] = (earningsByMonth[month] || 0) + commission;
        }
    });

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Object.keys(earningsByMonth),
            datasets: [{
                label: 'Monthly Earnings (Commission)',
                data: Object.values(earningsByMonth),
                fill: false,
                borderColor: 'rgba(75, 192, 192, 1)',
                tension: 0.1
            }]
        },
         options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function approveVendor(vendorId) {
    // Mock action
    alert(`Vendor ID ${vendorId} approved! (This is a mock action)`);
    // In a real app, you would send a PUT/POST request to update the vendor status
    // and then reload the dashboard data.
    loadDashboardData();
}

function rejectVendor(vendorId) {
    // Mock action
    alert(`Vendor ID ${vendorId} rejected! (This is a mock action)`);
    // In a real app, you would send a DELETE or PUT/POST request
    // and then reload the dashboard data.
    loadDashboardData();
}
