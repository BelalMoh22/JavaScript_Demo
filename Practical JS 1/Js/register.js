let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let registerBtn = document.getElementById("sign_up");
let emailregExp = /[\w\.]+@([\w-]+\.)+[\w-]{2,4}$/g;

registerBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (username.value == "" || email.value == "" || password.value == "") {
        alert("Please fill all the fields");
    }if(emailregExp.test(email.value) == false){
        console.log("email is not valid");
    }
    else {
        localStorage.setItem("username", username.value.trim());
        localStorage.setItem("email", email.value.trim());
        localStorage.setItem("password", password.value.trim());
        setTimeout(() => {
            window.location.href = "login.html";
        },1500);
    }
})