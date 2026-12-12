const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let yesSize = 1;
let noSize = 1;

noBtn.addEventListener("click", () => {
    yesSize += 0.2;
    noSize = Math.max(0.6, noSize - 0.08);

    yesBtn.style.transform = `scale(${yesSize})`;
    noBtn.style.transform = `scale(${noSize})`;
});

yesBtn.addEventListener("click", () => {
    document.querySelector(".question-card").innerHTML = `
        <div class="tiny-hearts">♡ ˚₊‧ ♡ ‧₊˚ ♡</div>
        <h1>I KNEW IT! 😭💗</h1>
        <p>You just made my day! 🎀</p>
    `;
});
