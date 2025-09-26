let links = document.getElementById("links");
let userInfo = document.getElementById("user_info");

let user = document.getElementById("user");

if(localStorage.getItem("username")){
    links.remove();
    userInfo.style.display = "flex";
    user.innerText = `Welcome ${localStorage.getItem("username")}`;
}

// Logout
let logout = document.getElementById("logout");
logout.addEventListener("click", () => {
    localStorage.clear();
})