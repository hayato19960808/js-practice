// 商品名・価格・在庫数を入力してボタンを押したら
// どれかが空なら「❌ 全て入力してください」
// 価格が0以下なら「❌ 正しい価格を入力してください」
// 在庫数が0未満なら「❌ 正しい在庫数を入力してください」
// 全て正しければ「✅ 登録完了！商品名：〇〇 価格：〇〇円 在庫：〇〇個」と表示してください
// PromiseとDOM操作を組み合わせて書いてください

// <input id="productName" type="text" placeholder="商品名を入力">
// <input id="price" type="number" placeholder="価格を入力">
// <input id="stock" type="number" placeholder="在庫数を入力">
// <button id="btn">登録</button>
// <p id="result"></p>


const inputProductName = document.getElementById("productName");
const inputPrice = document.getElementById("price");
const inputStock = document.getElementById("stock");
const inputBtn = document.getElementById("btn");
const inputResult = document.getElementById("result");

const ERR_MSG01 = "❌ 全て入力してください";
const ERR_MSG02 = "❌ 正しい価格を入力してください";
const ERR_MSG03 = "❌ 正しい在庫数を入力してください";
const BLANK = ""
const ZERO = 0;

inputBtn.addEventListener("click", async () => {
    try{
        if(!inputProductName.value || !inputPrice.value || !inputStock.value){
            inputResult.textContent = ERR_MSG01;
            return;
        }
        const check = await new Promise((resolve, reject) => {
            if(Number(inputPrice.value) <= ZERO){
                reject(ERR_MSG02);
            }else if(Number(inputStock.value) < ZERO){
                reject(ERR_MSG03);
            }else{
                resolve(`✅ 登録完了！商品名：${inputProductName.value} 価格：${inputPrice.value}円 在庫：${inputStock.value}個`);
            }
        })
        inputResult.textContent = check;
    }catch(err){
        inputResult.textContent = err;
    }
    inputProductName.value = BLANK;
    inputPrice.value = BLANK;
    inputStock.value = BLANK;
    
});

export {};