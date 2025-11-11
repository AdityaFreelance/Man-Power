document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const serviceId = parseInt(urlParams.get('serviceId'));
    let serviceDetails = null;

    if (serviceId) {
        fetchServiceDetails(serviceId).then(service => {
            serviceDetails = service;
            displayServiceDetails(service);
        });
    }

    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (serviceDetails) {
            document.getElementById('pay-button').disabled = false;
            alert('Booking details confirmed. Please proceed to payment.');
        }
    });

    const payButton = document.getElementById('pay-button');
    payButton.addEventListener('click', () => {
        if (serviceDetails) {
            mockRazorpayPayment(serviceDetails);
        }
    });
});

async function fetchServiceDetails(serviceId) {
    try {
        const response = await fetch(`http://localhost:3000/api/services`);
        const services = await response.json();
        return services.find(s => s.id === serviceId);
    } catch (error) {
        console.error('Error fetching service details:', error);
    }
}

function displayServiceDetails(service) {
    if (service) {
        document.getElementById('service-name').value = service.title;
        const bookingSummary = document.getElementById('booking-summary');
        bookingSummary.innerHTML = `
            <h5 class="card-title">${service.title}</h5>
            <p class="card-text">${service.description}</p>
            <p class="card-text"><strong>Price:</strong> $${service.price} / ${service.priceType}</p>
            <hr>
            <p class="card-text"><strong>Total Amount:</strong> $${service.price}</p>
        `;
    }
}

async function mockRazorpayPayment(service) {
    const paymentResultDiv = document.getElementById('payment-result');
    paymentResultDiv.innerHTML = '<div class="alert alert-info">Processing payment...</div>';

    try {
        // 1. Create an order on the backend
        const orderResponse = await fetch('http://localhost:3000/api/create-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: service.price * 100 }) // Amount in paise
        });
        const order = await orderResponse.json();

        // 2. Simulate Razorpay checkout
        const options = {
            key: 'YOUR_MOCK_KEY_ID', // Not needed for mock
            amount: order.amount,
            currency: 'INR',
            name: 'Manpower Marketplace',
            description: `Payment for ${service.title}`,
            order_id: order.order_id,
            handler: async function (response) {
                // 3. Verify the payment on the backend
                const verificationResponse = await fetch('http://localhost:3000/api/verify-payment', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        order_id: response.razorpay_order_id,
                        payment_id: response.razorpay_payment_id
                    })
                });
                const verificationResult = await verificationResponse.json();

                if (verificationResult.status === 'success') {
                    paymentResultDiv.innerHTML = `
                        <div class="alert alert-success">
                            <strong>Payment Successful!</strong><br>
                            Order ID: ${verificationResult.order_id}<br>
                            Your booking is confirmed.
                        </div>`;
                } else {
                     paymentResultDiv.innerHTML = '<div class="alert alert-danger">Payment Verification Failed!</div>';
                }
            },
            prefill: {
                name: 'Test User',
                email: 'test.user@example.com',
                contact: '9999999999'
            }
        };
        
        // In a real scenario, you would use `new Razorpay(options)`.
        // Here, we simulate a successful payment by directly calling the handler.
        console.log('Simulating Razorpay checkout with options:', options);
        setTimeout(() => {
            options.handler({
                razorpay_order_id: options.order_id,
                razorpay_payment_id: `pay_mock_${Date.now()}`
            });
        }, 1500);


    } catch (error) {
        console.error('Payment error:', error);
        paymentResultDiv.innerHTML = '<div class="alert alert-danger">An error occurred during payment.</div>';
    }
}
