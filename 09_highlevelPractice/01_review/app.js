// 以下の条件でHTMLとCSSとJSを書いてください。
//
// ・APIからユーザー一覧を取得してカード形式で表示する
//
// HTML：
// ・h1で「ユーザー一覧」と表示
// ・id="container" のdivを1つ作る
// ・CSSとJSを読み込む
//
// CSS：
// ・containerはdisplay:flex・flex-wrap:wrap・padding:20px
// ・class="card" は横幅200px・背景白・padding:20px・
//   margin:10px・border-radius:8px・box-shadow:0 2px 4px gray
//   hoverで背景色がlightblueに・transition:0.3s
//
// JS：
// ・以下のURLからユーザー一覧を取得する
//   URL: "https://jsonplaceholder.typicode.com/users"
// ・取得したユーザーごとにclass="card"のdivを作って
//   h2でname、pでemailを表示してcontainerに追加する
// ・エラーハンドリングあり

const container = document.getElementById("container")

async function getUserList(){
    try{
        const result = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await result.json();

        for(let i=0; i < users.length; i++){
            const card = document.createElement("div");
            const h2 = document.createElement("h2");
            const p = document.createElement("p");

            h2.textContent = users[i].name;
            p.textContent = users[i].email;

            card.appendChild(h2);
            card.appendChild(p);

            card.className = "card"
            container.appendChild(card);
        }

        window.alert("読み込み完了");

    }catch(err){
        window.alert("エラーが発生しました。");
    }
}

getUserList();
