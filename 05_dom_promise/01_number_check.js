// ============================================
// 問題: 数値を入力してボタンを押したら
// 0より大きければ「✅ 有効な数値です」
// 0以下なら「❌ 無効な数値です」と表示する
// ============================================

// HTML:
// <input id="input" type="number" placeholder="数値を入力">
// <button id="btn">チェック</button>
// <p id="result"></p>

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", async () => {
  if (!input.value) {
    result.textContent = "❌ 数値を入力してください";
    return;
  }

  try {
    const check = await new Promise((resolve, reject) => {
      if (Number(input.value) > 0) {
        resolve("✅ 有効な数値です");
      } else {
        reject("❌ 無効な数値です");
      }
    });
    result.textContent = check;
  } catch(err) {
    result.textContent = err;
  }

  input.value = "";
});
