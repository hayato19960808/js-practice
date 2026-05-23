// ユーザー名とパスワードを入力してボタンを押したら
// ユーザー名が"admin"かつパスワードが"password123"なら「✅ ログイン成功！」
// どちらかが違えば「❌ ユーザー名またはパスワードが違います」
// 空の場合は「❌ 全て入力してください」と表示してください
// PromiseとDOM操作を組み合わせて書いてください

// <input id="username" type="text" placeholder="ユーザー名を入力">
// <input id="password" type="text" placeholder="パスワードを入力">
// <button id="btn">ログイン</button>
// <p id="result"></p>

const username = document.getElementById("username");
const password = document.getElementById("password");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

const CORRECT_MSG01 = "✅ ログイン成功！";
const ERR_MSG01 = "❌ 全て入力してください";
const ERR_MSG02 = "❌ ユーザー名またはパスワードが違います";
const CORRECT_USERNAME = "admin";
const CORRECT_PASSWORD = "password123";

btn.addEventListener("click", async () => {
    try{
        if(!username.value || !password.value){
            result.textContent = ERR_MSG01;
            return;
        }

        const check = await new Promise((resolve, reject) => {
            if(username.value === CORRECT_USERNAME && password.value === CORRECT_PASSWORD){
                resolve(CORRECT_MSG01);
            }else{
                reject(ERR_MSG02);
            }
        });
        result.textContent = check;
    }catch(err){
        result.textContent = err;
    } 
    username.value = "";
    password.value = "";
});

export {};