function login(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim().toLowerCase();
    const password = document.getElementById("password").value.trim();

    if (username === "admin" && password === "1234") {
        window.location.href = "/pages/dashboard.html";
    } else {
        document.getElementById("errorMsg").classList.remove("d-none");
    }
}
