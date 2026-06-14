let emailsec = document.querySelector(".emailin")
let input = document.querySelector(".email");
let subscribe = document.querySelector(".emailbutton");
subscribe.setAttribute("type", "submit");
input.setAttribute("type", "email");
let p = document.createElement("p");
p.classList.add("emailmsg");
let inputval = input.value;

subscribe.addEventListener("click", function () {
    if (input.value.includes("@gmail.com")) {
        p.innerText = "we have sent you an email";
        p.style.color = "green";
        emailsec.appendChild(p);
        setTimeout(function () {
            p.innerHTML = "";
            input.value = "";
        }, 2500);
    } else {
        p.innerText = "enter a valid email";
        p.style.color = "red";
        emailsec.appendChild(p);
        setTimeout(function () {
            p.innerText = "";
        }, 2000);
    }
})
emailsec.appendChild(p);


let ham = document.querySelector(".hamburger");
let aside = document.querySelector("aside");
let x = document.querySelector(".close");
let body = document.querySelector("body");
ham.addEventListener("click", function () {
    aside.style.transform = "translateX(0px)";
    body.classList.add("hidden");
});
x.addEventListener("click", function () {
    aside.style.transform = "translateX(-200px)";
    body.classList.remove("hidden");
    submenu.style.display = "none";

});
let submenu = document.querySelector("aside .submenu ul");

function show() {
    if (submenu.style.display === "block") {
        submenu.style.display = "none";
    } else {
        submenu.style.display = "block";
    }
}
