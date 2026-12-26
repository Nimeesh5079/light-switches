const buttons = document.querySelectorAll(".bit")
// A: get the "total" span
const totalSpan = document.getElementById("total");
const letterSpan = document.getElementById("letter");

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
        letterSpan.textContent = String.fromCharCode(sum);
        if (sum < 32 || sum === 127) {
            letterSpan.textContent = "No short letters to show ";
        }
    });
});
const grid = document.getElementById("grid");

for (let i = 0; i < 64; i++) {
    const box = document.createElement("div");
    box.className = "box";
    box.addEventListener("click", function () {
        box.classList.toggle("on");
        showRows();
    });
    grid.appendChild(box);
}
const rows = document.getElementById("rows");

function showRows() {
    const boxes = document.querySelectorAll(".box");
    let text = "";

    for (let i = 0; i < 64; i++) {
        if (boxes[i].classList.contains("on")) {
            text = text + "1";
        } else {
            text = text + "0";
        }

        if (i % 8 === 7) {
            text = text + "\n";
        }
    }

    rows.textContent = text;
}
showRows();