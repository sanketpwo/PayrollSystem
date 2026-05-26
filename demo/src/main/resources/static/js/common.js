function logout() {
    // Optional: clear session/local storage
    localStorage.clear();

    // Redirect to login page
    window.location.href = "/login.html";
}