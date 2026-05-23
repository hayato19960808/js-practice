// 入力フォームにユーザー名とパスワードを入力してボタンを押したら
// ユーザー名が3文字以上かつパスワードが8文字以上なら「✅ 登録完了！」
// どちらかが条件を満たさなければ「❌ 入力内容が正しくありません」と表示してください
// 空の場合は「❌ 全て入力してください」と表示してください
// PromiseとDOM操作を組み合わせて書いてください

// <input id="username" type="text" placeholder="ユーザー名を入力">
// <input id="password" type="text" placeholder="パスワードを入力">
// <button id="btn">登録</button>
// <p id="result"></p>

const username = document.getElementById("username");
const password = document.getElementById("password");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

const usernameLengthLimit = 3;
const passwordLengthLimit = 8;

btn.addEventListener("click", async () => {
    if(!username.value || !password.value){
      result.textContent = "❌ 全て入力してください";
      return;
    }

    try{
        const check = await new Promise((resolve, reject) => {
            if(username.value.length >= usernameLengthLimit && password.value.length >= passwordLengthLimit){
              resolve("✅ 登録完了！");
            }else{
              reject("❌ 入力内容が正しくありません")
            }
        });
        result.textContent = check;
    }catch(err){
        result.textContent = err;
    }
    username.value = "";
    password.value = "";
});