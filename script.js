// ======================================
// BACKEND URL
// ======================================

const API_URL = "https://ai-chat-analytics-platform-1.onrender.com";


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

            const response = await fetch(`${API_URL}/register`, {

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

            alert("Cannot connect to backend.");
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


            const response = await fetch(`${API_URL}/login`, {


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


            alert("Cannot connect to backend.");
            console.error(error);


        }


    });


}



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

            "wss://ai-chat-analytics-platform-1.onrender.com/ws/" + token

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