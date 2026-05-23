// メールアドレスとパスワードを入力してボタンを押したら
// どちらかが空なら「❌ 全て入力してください」
// メールアドレスに@が含まれていてパスワードが8文字以上なら「✅ ログイン成功！」
// それ以外なら「❌ 入力内容が正しくありません」と表示してください
// PromiseとDOM操作を組み合わせて書いてください

// <input id="email" type="text" placeholder="メールアドレスを入力">
// <input id="password" type="text" placeholder="パスワードを入力">
// <button id="btn">ログイン</button>
// <p id="result"></p>

const email = document.getElementById("email");
const password = document.getElementById("password");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

const CORRECT_MSG01 = "✅ ログイン成功！";
const ERR_MSG01 = "❌ 全て入力してください";
const ERR_MSG02 = "❌ 入力内容が正しくありません";
const checkChar = "@";
const passwordUnderLimit = 8;

btn.addEventListener("click", async () => {
    try{
        if(!email.value || !password.value){
            result.textContent = ERR_MSG01;
            return;
        }

        const check = await new Promise((resolve, reject) => {
            if(email.value.includes(checkChar) && password.value.lengt >= passwordUnderLimit){
                resolve(CORRECT_MSG01);
            }else{
                reject(ERR_MSG02);
            }
        });
        result.textContent = check;

    }catch(err){
        result.textContent = err;
    }

    email.value = "";
    password.value = "";
});

export {};