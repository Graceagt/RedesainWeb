// script.js
function loadHTML(elementId, filePath) {
    fetch(filePath)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.text();
        })
        .then(data => {
            document.getElementById(elementId).innerHTML = data;
        })
        .catch(error => {
            console.error('Error loading HTML:', error);
        });
}

// Load the navbar
loadHTML('navbar', 'navbar.html');
loadHTML('footer', 'footer.html');
loadHTML('navbarsebelum', 'navbarsebelum.html');



document.getElementById('to-login').addEventListener('click', function(event) {
    event.preventDefault(); // Mencegah aksi default tautan
    window.location.href = 'login.html'; // Ganti dengan path ke halaman login Anda
});

document.getElementById('to-regist').addEventListener('click', function(event) {
    event.preventDefault(); // Mencegah aksi default tautan
    window.location.href = 'membership.html'; // Ganti dengan path ke halaman login Anda
});


// script.js

function validateForm() {
    // Select form fields
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Check if all fields are filled
    if (email && password) {
        // Redirect to the profile page
        window.location.href = "profile.html";
        return false; // Prevents the form from submitting to a new page
    } else {
        alert('Please fill out all fields.');
        return false; // Prevents the form from submitting if not valid
    }
}

function validateForm2() {
    // Select form fields
    const name = document.getElementById('name').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const birthdate = document.getElementById('birthdate').value;
    const gender = document.getElementById('gender').value;

    // Check if all fields are filled
    if (name && username && email && password && confirmPassword && birthdate && gender) {
        // Redirect to the profile page
        window.location.href = "login.html";
        return false; // Prevents the form from submitting to a new page
    } else {
        alert('Please fill out all fields.');
        return false; // Prevents the form from submitting if not valid
    }
}




       