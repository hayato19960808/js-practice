// ============================================
// 問題: パスワードが8文字以上かつ@が含まれていれば成功
// ============================================

// HTML:
// <input id="input" type="text" placeholder="パスワードを入力">
// <button id="btn">確認</button>
// <p id="result"></p>

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", async () => {
  if (!input.value) {
    result.textContent = "❌ パスワードを入力してください";
    return;
  }

  try {
    const check = await new Promise((resolve, reject) => {
      if (input.value.length >= 8 && input.value.includes("@")) {
        resolve("✅ 安全なパスワードです");
      } else {
        reject("❌ パスワードが条件を満たしていません");
      }
    });
    result.textContent = check;
  } catch(err) {
    result.textContent = err;
  }

  input.value = "";
});
