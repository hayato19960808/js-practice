// 問題：
// Promiseを使って以下の処理を書いてください。
// ・引数にメールアドレスを受け取る関数 checkEmail を作る
// ・メールアドレスに"@"が含まれていれば resolve("有効なメールアドレスです")
// ・含まれていなければ reject("無効なメールアドレスです")
// ・結果をコンソールに表示する
const email = "test@gmail.com"
const CORRECT_MSG = "有効なメールアドレスです";
const ERR_MSG = "無効なメールアドレスです";

async function checkEmail(mail) {
  return new Promise((resolve, reject) => {
    if (mail.includes("@")) {
      resolve(CORRECT_MSG);
    } else {
      reject(ERR_MSG);
    }
  });
}

checkEmail(email)
.then(result => console.log(result))
.catch(err => console.log(err));

export {};