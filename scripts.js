let pass = document.querySelector("#password");
let msg = document.querySelector("#message");
let str = document.querySelector("#strength");


pass.addEventListener("input", () => {
    if (pass.value.length > 0) {
        msg.style.display = "block"
    }
    else {
        msg.style.display = "none"
    }
    if (pass.value.length < 4) {
        str.innerHTML = "very easy to crack.";
        pass.style.borderColor = "#ff5925";
        msg.style.color = "#ff5925"

    } else if (pass.value.length > 4 && pass.value.length <= 8) {
        str.innerHTML = "Ok but Need to be More Strong."
        pass.style.borderColor = "yellow";
        msg.style.color = "yellow"

    } else if (pass.value.length > 9) {
        str.innerHTML = "Strong Enough."
        pass.style.borderColor = "lightgreen";
        msg.style.color = "lightgreen"
    }
})