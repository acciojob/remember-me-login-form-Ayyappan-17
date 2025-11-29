// Create form elements dynamically
const body = document.body;

// Heading
const heading = document.createElement("h1");
heading.textContent = "Login Form";
body.appendChild(heading);

// Form
const form = document.createElement("form");

// Username
const usernameLabel = document.createElement("label");
usernameLabel.textContent = "Username: ";
const usernameInput = document.createElement("input");
usernameInput.type = "text";
usernameInput.id = "username";
usernameInput.placeholder = "Username";
usernameLabel.appendChild(usernameInput);
form.appendChild(usernameLabel);
form.appendChild(document.createElement("br"));

// Password
const passwordLabel = document.createElement("label");
passwordLabel.textContent = "Password: ";
const passwordInput = document.createElement("input");
passwordInput.type = "password";
passwordInput.id = "password";
passwordInput.placeholder = "Password";
passwordLabel.appendChild(passwordInput);
form.appendChild(passwordLabel);
form.appendChild(document.createElement("br"));

// Remember Me checkbox
const checkboxLabel = document.createElement("label");
const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.id = "checkbox";
checkboxLabel.appendChild(checkbox);
checkboxLabel.appendChild(document.createTextNode(" Remember me."));
form.appendChild(checkboxLabel);
form.appendChild(document.createElement("br"));

// Submit button
const submitBtn = document.createElement("input");
submitBtn.type = "submit";
submitBtn.value = "Submit";
submitBtn.id = "submit";
form.appendChild(submitBtn);

body.appendChild(form);

// Existing User Login Button (hidden initially)
const existingBtn = document.createElement("button");
existingBtn.id = "existing";
existingBtn.textContent = "Login as existing user";
existingBtn.style.display = "none";
body.appendChild(existingBtn);

// Function to check if credentials exist in localStorage
function checkExistingUser() {
    const savedUsername = localStorage.getItem("username");
    const savedPassword = localStorage.getItem("password");

    if (savedUsername && savedPassword) {
        existingBtn.style.display = "inline-block";
    } else {
        existingBtn.style.display = "none";
    }
}

// Form Submit Behavior
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    alert(`Logged in as ${username}`);

    if (checkbox.checked) {
        // Save credentials
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);
    } else {
        // Remove saved credentials
        localStorage.removeItem("username");
        localStorage.removeItem("password");
    }

    checkExistingUser();
});

// Existing User Login
existingBtn.addEventListener("click", () => {
    const savedUsername = localStorage.getItem("username");
    alert(`Logged in as ${savedUsername}`);
});

// Initialize on page load
checkExistingUser();
