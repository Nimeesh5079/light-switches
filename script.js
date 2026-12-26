const buttons = document.querySelectorAll(".bit")
// A: get the "total" span
const totalSpan = document.getElementById("total");
// B: make sum, starting at 0
let sum = 0;




buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        if (btn.textContent === "0") {
            btn.textContent = "1";
            // C: add this button's value to sum
            sum = sum + Number(btn.dataset.value);
        } else {
            btn.textContent = "0";
            // D: subtract this button's value from sum
            sum = sum - Number(btn.dataset.value);
        }
        // E: show sum inside the span
        totalSpan.textContent = sum;
    });
});