document.addEventListener('DOMContentLoaded', () => {
    // Handle login form submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            // Mock login logic
            if (email.includes('admin')) {
                alert('Admin login successful! Redirecting to admin dashboard.');
                window.location.href = 'admin.html';
            } else {
                alert('Customer/Vendor login successful! Redirecting to home.');
                window.location.href = 'index.html';
            }
        });
    }

    // Handle registration form submission
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        const roleSelect = document.getElementById('role');
        const vendorFields = document.getElementById('vendor-fields');

        // Show/hide vendor fields based on role selection
        roleSelect.addEventListener('change', () => {
            if (roleSelect.value === 'vendor') {
                vendorFields.style.display = 'block';
            } else {
                vendorFields.style.display = 'none';
            }
        });

        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const role = roleSelect.value;
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            // Mock registration logic
            console.log('Registering new user:', { name, email, role });
            alert(`Registration as a ${role} successful! Please login.`);
            window.location.href = 'login.html';
        });
    }
});
