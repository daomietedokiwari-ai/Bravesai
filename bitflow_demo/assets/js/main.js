function signup() {
    let email = document.getElementById("signup-email").value;
    let pass = document.getElementById("signup-pass").value;
    if (email === "" || pass === "") { alert("All fields required"); return; }
    localStorage.setItem("bitflowUser", email);
    localStorage.setItem("bitflowPass", pass);
    alert("Account created! $500 demo bonus added.");
    window.location.href = "login.html";
}

function login() {
    let email = document.getElementById("login-email").value;
    let pass = document.getElementById("login-pass").value;
    if (email === localStorage.getItem("bitflowUser") &&
        pass === localStorage.getItem("bitflowPass")) {
        window.location.href = "dashboard.html";
    } else { alert("Incorrect email or password."); }
}

function logout() { alert("Logged out."); window.location.href = "login.html"; }

function sendMessage() {
    let input = document.getElementById("chat-input");
    let log = document.getElementById("chat-log");
    if (input.value.trim() === "") return;
    log.innerHTML += `<p><b>You:</b> ${input.value}</p>`;
    log.innerHTML += `<p><b>Support:</b> Thanks for reaching out! This is a demo support system.</p>`;
    input.value = "";
}