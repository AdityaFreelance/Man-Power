document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const vendorId = parseInt(urlParams.get('id'));

    if (vendorId) {
        fetchVendorDetails(vendorId);
        fetchVendorServices(vendorId);
        fetchVendorReviews(vendorId);
    }

    const addReviewForm = document.getElementById('add-review-form');
    addReviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addReview(vendorId);
    });
});

async function fetchVendorDetails(vendorId) {
    try {
        const response = await fetch(`http://localhost:3000/api/vendors`);
        const vendors = await response.json();
        const vendor = vendors.find(v => v.id === vendorId);

        if (vendor) {
            const vendorProfileContainer = document.getElementById('vendor-profile-container');
            vendorProfileContainer.innerHTML = `
                <div class="col-md-4">
                    <img src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" class="img-fluid rounded" alt="${vendor.businessName}">
                </div>
                <div class="col-md-8">
                    <h2>${vendor.businessName}</h2>
                    <p class="text-muted">${vendor.category}</p>
                    <p><strong>Location:</strong> ${vendor.location}</p>
                    <p><strong>Rating:</strong> ${vendor.rating} <i class="text-warning fa-solid fa-star"></i></p>
                    <p>A brief description of the vendor and their business goes here. This can be fetched from a more detailed vendor profile endpoint if available.</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error fetching vendor details:', error);
    }
}

async function fetchVendorServices(vendorId) {
    try {
        const response = await fetch(`http://localhost:3000/api/services`);
        const services = await response.json();
        const vendorServices = services.filter(s => s.vendorId === vendorId);

        const vendorServicesContainer = document.getElementById('vendor-services-container');
        vendorServicesContainer.innerHTML = '';

        if (vendorServices.length > 0) {
            vendorServices.forEach(service => {
                const serviceCard = `
                    <div class="col-md-4 mb-4">
                        <div class="card h-100">
                            <img src="${service.images[0]}" class="card-img-top" alt="${service.title}" style="height: 200px; object-fit: cover;">
                            <div class="card-body">
                                <h5 class="card-title">${service.title}</h5>
                                <p class="card-text">${service.description}</p>
                                <p class="card-text"><strong>Price:</strong> $${service.price} / ${service.priceType}</p>
                                <a href="booking.html?serviceId=${service.id}" class="btn btn-success">Book Now</a>
                            </div>
                        </div>
                    </div>
                `;
                vendorServicesContainer.innerHTML += serviceCard;
            });
        } else {
            vendorServicesContainer.innerHTML = '<p>No services offered by this vendor yet.</p>';
        }
    } catch (error) {
        console.error('Error fetching vendor services:', error);
    }
}

async function fetchVendorReviews(vendorId) {
    try {
        const response = await fetch(`http://localhost:3000/api/reviews`);
        const reviews = await response.json();
        const vendorReviews = reviews.filter(r => r.vendorId === vendorId);

        const vendorReviewsContainer = document.getElementById('vendor-reviews-container');
        vendorReviewsContainer.innerHTML = '';

        if (vendorReviews.length > 0) {
            vendorReviews.forEach(review => {
                const reviewHtml = `
                    <div class="card mb-3">
                        <div class="card-body">
                            <p><strong>Rating:</strong> ${review.rating} <i class="text-warning fa-solid fa-star"></i></p>
                            <p>${review.comment}</p>
                            <small class="text-muted">By User ID: ${review.userId}</small>
                        </div>
                    </div>
                `;
                vendorReviewsContainer.innerHTML += reviewHtml;
            });
        } else {
            vendorReviewsContainer.innerHTML = '<p>No reviews for this vendor yet.</p>';
        }
    } catch (error) {
        console.error('Error fetching vendor reviews:', error);
    }
}

async function addReview(vendorId) {
    const rating = document.getElementById('rating-input').value;
    const comment = document.getElementById('comment-input').value;
    const userId = 1; // Mock user ID

    // In a real app, this would be a POST request to the backend
    console.log('Adding review:', { userId, vendorId, rating, comment });
    alert('Review submitted successfully! (This is a mock action)');
    
    // To visually show the new review, we can add it to the DOM directly
    const vendorReviewsContainer = document.getElementById('vendor-reviews-container');
    const newReviewHtml = `
        <div class="card mb-3">
            <div class="card-body">
                <p><strong>Rating:</strong> ${rating} <i class="text-warning fa-solid fa-star"></i></p>
                <p>${comment}</p>
                <small class="text-muted">By User ID: ${userId}</small>
            </div>
        </div>
    `;
    vendorReviewsContainer.innerHTML += newReviewHtml;

    document.getElementById('add-review-form').reset();
}
