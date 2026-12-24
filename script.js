const buttons = document.querySelectorAll(".bit");

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        if (btn.textContent === "0") {
            btn.textContent = "1";
        } else {
            btn.textContent = "0";

        }
    });

});