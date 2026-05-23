// ============================================
// Promiseの基本構造
// ============================================

// resolve → 成功した時に呼ぶ
// reject  → 失敗した時に呼ぶ
// then    → resolveが呼ばれた時に動く
// catch   → rejectが呼ばれた時に動く

const promise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("成功！");
  } else {
    reject("失敗！");
  }
});

promise
  .then(result => console.log(result))  // "成功！"
  .catch(error => console.log(error));


// ============================================
// 問題: パスワードが"pass123"なら成功、違えば失敗
// ============================================

const password = "pass123";

async function checkPassword() {
  try {
    const result = await new Promise((resolve, reject) => {
      if (password === "pass123") {
        resolve("ログイン成功！");
      } else {
        reject("パスワードが違います");
      }
    });
    console.log(result);
  } catch(err) {
    console.log(err);
  }
}

checkPassword();
