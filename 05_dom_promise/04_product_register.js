// ============================================
// 問題: 商品名と価格を入力してボタンを押したら
// 価格が0より大きければ「✅ 商品名：〇〇 価格：〇〇円」
// 0以下なら「❌ 価格が正しくありません」と表示する
// ============================================

// HTML:
// <input id="name" type="text" placeholder="商品名を入力">
// <input id="price" type="number" placeholder="価格を入力">
// <button id="btn">登録</button>
// <p id="result"></p>

const name = document.getElementById("name");
const price = document.getElementById("price");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", async () => {
  // 空チェックはPromiseの外で行う
  if (!name.value || !price.value) {
    result.textContent = "❌ 商品名と価格を入力してください";
    return;
  }

  try {
    const check = await new Promise((resolve, reject) => {
      if (Number(price.value) > 0) {
        resolve("✅ 商品名：" + name.value + " 価格：" + price.value + "円");
      } else {
        reject("❌ 価格が正しくありません");
      }
    });
    result.textContent = check;
    name.value = "";
    price.value = "";
  } catch(err) {
    result.textContent = err;
  }
});
