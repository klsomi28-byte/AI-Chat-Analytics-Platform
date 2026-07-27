// ======================================
// REGISTER PAGE
// ======================================

const registerButton = document.getElementById("registerBtn");

if (registerButton) {

    registerButton.addEventListener("click", async function () {

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (username === "" || password === "" || confirmPassword === "") {
            alert("Please fill all fields.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {
            const response = await fetch("http://127.0.0.1:8000/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const result = await response.json();

            alert(result.message);

            if (result.message === "Registration Successful") {
                window.location.href = "login.html";
            }

        } catch (error) {
            alert("Cannot connect to backend. Make sure FastAPI server is running.");
            console.error(error);
        }

    });

}


// ======================================
// LOGIN PAGE
// ======================================

const loginButton = document.getElementById("loginBtn");

if (loginButton) {

    loginButton.addEventListener("click", async function () {

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        if (username === "" || password === "") {
            alert("Enter username and password.");
            return;
        }

        try {
            const response = await fetch("http://127.0.0.1:8000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const result = await response.json();

            if (result.status === "success") {
                localStorage.setItem("token", result.token);
                window.location.href = "chat.html";
            } else {
                alert(result.message);
            }

        } catch (error) {
            alert("Cannot connect to backend. Make sure FastAPI server is running.");
            console.error(error);
        }

    });

}


// ======================================
// CHAT PAGE
// ======================================

// ======================================
// CHAT PAGE
// ======================================

const sendButton = document.getElementById("sendBtn");

if (sendButton) {

    const token = localStorage.getItem("token");

    if (!token) {

        alert("Please login first.");

        window.location.href = "login.html";

    } else {

        const socket = new WebSocket(
            "ws://127.0.0.1:8000/ws/" + token
        );

        socket.onopen = function () {

    alert("WebSocket Connected");

    console.log("WebSocket Connected");

};
        socket.onmessage = function (event) {

            const chatBox = document.getElementById("chatBox");

            chatBox.innerHTML += "<p>" + event.data + "</p>";

        };

        socket.onerror = function () {
            alert("WebSocket Connection Failed.");
        };

        sendButton.addEventListener("click", function () {

            const receiver = document.getElementById("receiver").value;

            const message = document.getElementById("message").value;

            if (receiver === "" || message === "") {

                alert("Please enter receiver and message.");

                return;

            }

            socket.send(receiver + "|" + message);

            document.getElementById("message").value = "";

        });

    }

}