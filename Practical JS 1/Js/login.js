let username = document.getElementById("username");
let password = document.getElementById("password");
let LoginBtn = document.getElementById("sign_in");

LoginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if(username.value == "" || password.value == "") {
        alert("Please fill all the fields");
    }
    else {
        if(username.value.trim() === localStorage.getItem("username").trim() && password.value.trim() === localStorage.getItem("password").trim()){ 
            setTimeout(() => {
                window.location.href = "index.html";
            },1500)
        }else{
            alert("Invalid username or password");
        }
    }
})