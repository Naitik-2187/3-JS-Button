let btn = document.querySelector(".btn")

function clk() {
    if (btn.innerHTML == "Subscribe") {
        btn.innerHTML = "Subscribed"
        btn.classList.add("btn2");
    } else {
        btn.innerHTML = "Subscribe"
        btn.classList.remove("btn2");
    }
}