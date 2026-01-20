// Validate Full Name
function validateName() {
    let name = document.getElementById("name").value.trim();
    let error = document.getElementById("nameError");

    if (name.length < 5) {
        error.innerText = "Name must be at least 5 characters";
        return false;
    }
    error.innerText = "";
    return true;
}

// Validate Email
function validateEmail() {
    let email = document.getElementById("email").value.trim();
    let error = document.getElementById("emailError");

    if (!email.includes("@")) {
        error.innerText = "Enter correct email";
        return false;
    }
    error.innerText = "";
    return true;
}

// Validate Phone Number
function validatePhone() {
    let phone = document.getElementById("phone").value.trim();
    let error = document.getElementById("phoneError");

    if (phone.length !== 10 || phone === "1234567890" || isNaN(phone)) {
        error.innerText = "Enter valid 10-digit phone number";
        return false;
    }
    error.innerText = "";
    return true;
}

// Validate Password
function validatePassword() {
    let password = document.getElementById("password").value;
    let name = document.getElementById("name").value.toLowerCase();
    let error = document.getElementById("passwordError");

    if (password.length < 8) {
        error.innerText = "Password must be at least 8 characters";
        return false;
    }

    if (password.toLowerCase() === "password" || password.toLowerCase() === name) {
        error.innerText = "Password is not strong";
        return false;
    }

    error.innerText = "";
    return true;
}

// Validate Confirm Password
function validateConfirmPassword() {
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let error = document.getElementById("confirmPasswordError");

    if (password !== confirmPassword) {
        error.innerText = "Passwords do not match";
        return false;
    }
    error.innerText = "";
    return true;
}

// Final Form Validation (onSubmit)
function validateForm() {

    let nameValid = validateName();
    let emailValid = validateEmail();
    let phoneValid = validatePhone();
    let passwordValid = validatePassword();
    let confirmPasswordValid = validateConfirmPassword();

    // If any validation fails, stop form submission
    if (!nameValid || !emailValid || !phoneValid || !passwordValid || !confirmPasswordValid) {
        return false;
    }

    alert("Form Submitted Successfully!");
    return true;
}