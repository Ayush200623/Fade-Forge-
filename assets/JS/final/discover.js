document.querySelectorAll('.createform').forEach(button => {
    button.addEventListener('click', function () {
        const location = this.value;
        const modal = document.getElementById('popupForm');
        const message = document.getElementById('selectedLocationText');
        message.textContent = `You have selected ${location} for our service`;

        modal.style.display = 'flex';
        document.body.classList.add('hidden');
    });
});

document.querySelector('.close-btn').addEventListener('click', function () {
    document.getElementById('popupForm').style.display = 'none';
    document.body.classList.remove('hidden');
});

window.addEventListener('click', function (e) {
    const modal = document.getElementById('popupForm');
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.classList.remove('hidden');
    }
});
document.querySelector('.modal-content form').addEventListener('submit', function (e) {
    alert("Booking submitted successfully!");
    enableScroll();
    document.getElementById('popupForm').style.display = 'none';
    e.preventDefault();
    alert("Your booking was successful!");
    document.querySelector(".modal").style.display = "none";
    document.body.classList.remove("modal-open");
    this.reset();
});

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
        p.innerText = "we have sent you an email on " + input.value + ", Thankyou";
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
});

let submenu = document.querySelector("aside .submenu ul");

function show() {
    if (submenu.style.display === "block") {
        submenu.style.display = "none";
    } else {
        submenu.style.display = "block";
    }
}



