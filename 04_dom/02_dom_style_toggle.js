// ============================================
// 問題: ボタンをクリックするたびに背景色が赤と白で切り替わる
// ============================================

// HTML:
// <div id="box" style="width:200px; height:200px; background-color:white;"></div>
// <button id="btn">色を切り替える</button>

const box = document.getElementById("box");
const btn = document.getElementById("btn");

let isRed = false;

btn.addEventListener("click", () => {
  if (isRed) {
    box.style.backgroundColor = "white";
    isRed = false;
  } else {
    box.style.backgroundColor = "red";
    isRed = true;
  }
});


// ============================================
// 問題: ボタンをクリックするたびに文字が表示・非表示で切り替わる
// ============================================

// HTML:
// <p id="text">見えたり消えたり！</p>
// <button id="toggleBtn">切り替える</button>

const text = document.getElementById("text");
const toggleBtn = document.getElementById("toggleBtn");

let isVisible = true;

toggleBtn.addEventListener("click", () => {
  if (isVisible) {
    text.style.display = "none";
    isVisible = false;
  } else {
    text.style.display = "block";
    isVisible = true;
  }
});


// ============================================
// 問題: ボタンをクリックするたびにカウントが増えて
// 3の倍数になったら文字色を赤に変える
// ============================================

// HTML:
// <p id="count">0</p>
// <button id="countBtn">カウントアップ</button>

const count = document.getElementById("count");
const countBtn = document.getElementById("countBtn");

let cnt = 0;

countBtn.addEventListener("click", () => {
  cnt = cnt + 1;
  count.textContent = cnt;

  if (cnt % 3 === 0) {
    count.style.color = "red";
  } else {
    count.style.color = "black";
  }
});
