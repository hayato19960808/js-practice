// ============================================
// 問題: メールアドレスに@が含まれていれば成功、なければ失敗
// ============================================

// HTML:
// <input id="input" type="text" placeholder="メールアドレスを入力">
// <button id="btn">確認</button>
// <p id="result"></p>

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", async () => {
  if (!input.value) {
    result.textContent = "❌ メールアドレスを入力してください";
    return;
  }

  try {
    const check = await new Promise((resolve, reject) => {
      if (input.value.includes("@")) {
        resolve("✅ 有効なメールアドレスです");
      } else {
        reject("❌ メールアドレスが正しくありません");
      }
    });
    result.textContent = check;
  } catch(err) {
    result.textContent = err;
  }

  input.value = "";
});
