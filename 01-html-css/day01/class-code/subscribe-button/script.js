const button = document.querySelector("button")

function subscribe() {
    if(button.textContent === "구독") {
        button.textContent = "구독 중";
    } else {
        button.textContent = "구독"
    }
}

button.onclick = subscribe;
