document.addEventListener('DOMContentLoaded', () => {
    fetchTopVendors();
});

async function fetchTopVendors() {
    try {
        const response = await fetch('http://localhost:3000/api/vendors');
        const vendors = await response.json();

        const topVendorsContainer = document.getElementById('top-vendors-container');
        topVendorsContainer.innerHTML = '';

        vendors.slice(0, 3).forEach(vendor => {
            const vendorCard = `
                <div class="col-md-4">
                    <div class="card vendor-card">
                        <div class="card-body">
                            <h5 class="card-title">${vendor.businessName}</h5>
                            <p class="card-text">Category: ${vendor.category}</p>
                            <p class="card-text">Rating: ${vendor.rating} <i class="text-warning fa-solid fa-star"></i></p>
                            <a href="vendor.html?id=${vendor.id}" class="btn btn-primary">View Profile</a>
                        </div>
                    </div>
                </div>
            `;
            topVendorsContainer.innerHTML += vendorCard;
        });
    } catch (error) {
        console.error('Error fetching top vendors:', error);
    }
}
