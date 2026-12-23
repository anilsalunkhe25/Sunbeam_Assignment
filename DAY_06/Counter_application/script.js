const countEl = document.getElementById("count");
const incrementBtn = document.getElementById("increment-btn");
const decrementBtn = document.getElementById("decrement-btn");
const resetBtn = document.getElementById("reset-btn");

let count = 0;

function render() {
  countEl.textContent = count;
  countEl.classList.remove("positive", "negative", "zero");

  if (count > 0) {
    countEl.classList.add("positive");
  } else if (count < 0) {
    countEl.classList.add("negative");
  } else {
    countEl.classList.add("zero");
  }
}

incrementBtn.addEventListener("click", () => {
  count += 1;
  render();
});

decrementBtn.addEventListener("click", () => {
  count -= 1;
  render();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  render();
});

render();