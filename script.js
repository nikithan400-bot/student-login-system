function showLogin() {
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");

    // CHANGE LEFT SIDE
    document.getElementById("leftTitle").innerText = "Welcome Back!";
    document.getElementById("leftText").innerText = "Don't have an account?";
    document.getElementById("leftBtn").innerText = "Register";
    document.getElementById("leftBtn").onclick = showRegister;
}

function showRegister() {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");

    // CHANGE LEFT SIDE
    document.getElementById("leftTitle").innerText = "Get Started";
    document.getElementById("leftText").innerText = "Already have an account?";
    document.getElementById("leftBtn").innerText = "Log in";
    document.getElementById("leftBtn").onclick = showLogin;
}