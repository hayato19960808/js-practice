// 問題：
// Promiseを使って以下の処理を書いてください。
// ・引数に数字を受け取る関数 checkNumber を作る
// ・数字が0以上なら resolve("正の数です")
// ・数字が0未満なら reject("負の数です")
// ・then/catch でコンソールに結果を表示する
const ZERO = 0;
const CORRECT_MSG = "正の数です";
const ERR_MSG = "負の数です";

async function checkNumber(num){
    try{
        const result = await new Promise((resolve, reject) => {
            if(Number(num) >= ZERO){
                resolve(CORRECT_MSG);
            }else{
                reject(ERR_MSG);
            }
        });
        console.log(result);
    }catch(err){
        console.log(err);
    }
}

checkNumber(3);

export {};