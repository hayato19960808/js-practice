//
//ページ読み込み時に以下のURLからユーザー一覧を取得する
//URL: https://jsonplaceholder.typicode.com/users
//入力欄に文字を入力するたびにリアルタイムで絞り込む（input イベント）
//絞り込み条件は名前に入力した文字が含まれるもの
//絞り込んだ結果をカード形式で result に表示する
//h2でname、pでemail
//エラーハンドリングあり
//

const searchInput = document.getElementById("searchInput");
const result = document.getElementById("result");


async function getUsers(){
    try{
        const fetchResult = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await fetchResult.json();

        searchInput.addEventListener("input", () => {
            result.textContent = "";

            const filterd = users.filter(user => user.name.includes(searchInput.value))

            filterd.forEach(user => {
                
                const h2 = document.createElement("h2");
                const p = document.createElement("p");
                const card =document.createElement("div");
                card.className="card";
                h2.textContent = user.name;
                p.textContent = user.email;
                
                card.appendChild(h2);
                card.appendChild(p);
                result.appendChild(card);
            });

        });

    }catch(err){
        window.alert("エラーが発生しました。");
    }
}

getUsers();