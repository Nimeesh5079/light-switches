const btn = document.getElementById("bit");

btn.addEventListener("click", function () {
    if (btn.textContent === "0") {
        btn.textContent = "1";
    } else {
        btn.textContent = "0";
    }
});