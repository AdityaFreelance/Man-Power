document.addEventListener('DOMContentLoaded', () => {
    const filterForm = document.getElementById('filter-form');
    const priceFilter = document.getElementById('price-filter');
    const priceValue = document.getElementById('price-value');

    // Update price value display on range input
    priceFilter.addEventListener('input', () => {
        priceValue.textContent = `$${priceFilter.value}`;
    });

    // Fetch and display services on form submit
    filterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        fetchServices();
    });

    // Initial fetch of all services
    fetchServices();
});

async function fetchServices() {
    const category = document.getElementById('category-filter').value;
    const location = document.getElementById('location-filter').value;
    const price = document.getElementById('price-filter').value;

    let url = 'http://localhost:3000/api/services?';
    const params = new URLSearchParams();

    if (category) {
        params.append('category', category);
    }
    if (location) {
        params.append('location', location);
    }
    if (price) {
        params.append('price', price);
    }
    
    url += params.toString();

    try {
        const response = await fetch(url);
        const services = await response.json();
        displayServices(services);
    } catch (error) {
        console.error('Error fetching services:', error);
    }
}

async function displayServices(services) {
    const serviceCardsContainer = document.getElementById('service-cards-container');
    serviceCardsContainer.innerHTML = '';

    if (services.length === 0) {
        serviceCardsContainer.innerHTML = '<p class="text-center">No services found.</p>';
        return;
    }

    // We need vendor data to display category and location
    const vendorsResponse = await fetch('http://localhost:3000/api/vendors');
    const vendors = await vendorsResponse.json();

    services.forEach(service => {
        const vendor = vendors.find(v => v.id === service.vendorId);
        const serviceCard = `
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${service.images[0]}" class="card-img-top" alt="${service.title}" style="height: 200px; object-fit: cover;">
                    <div class="card-body">
                        <h5 class="card-title">${service.title}</h5>
                        <p class="card-text">${service.description}</p>
                        <p class="card-text"><strong>Price:</strong> $${service.price} / ${service.priceType}</p>
                        <p class="card-text"><strong>Vendor:</strong> ${vendor ? vendor.businessName : 'N/A'}</p>
                        <p class="card-text"><strong>Rating:</strong> ${vendor ? vendor.rating : 'N/A'} <i class="text-warning fa-solid fa-star"></i></p>
                        <a href="vendor.html?id=${service.vendorId}" class="btn btn-primary">View Details</a>
                    </div>
                </div>
            </div>
        `;
        serviceCardsContainer.innerHTML += serviceCard;
    });
}
