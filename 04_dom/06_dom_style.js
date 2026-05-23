// 問題：
// ボタンをクリックするたびに
// id="box" の背景色が赤と青で交互に切り替わるようにしてください。
//
// HTML構造：
// <button id="btn">切り替え</button>
// <div id="box" style="width:100px; height:100px;"></div>

const inputBtn = document.getElementById("btn");
const inputBox = document.getElementById("box");
let flg = false;

inputBtn.addEventListener("click", () => {
    if(flg){
        inputBox.style.backgroundColor = "red";
        flg = false;
    }else{
        inputBox.style.backgroundColor = "blue";
        flg = true;
    }
});

export {};