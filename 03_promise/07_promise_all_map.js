// 以下の条件でコードを書いてください。
//
// ・ユーザー情報と投稿一覧を Promise.all で同時取得する
// ・投稿のタイトルだけを配列にする
// ・ユーザー名と投稿タイトル一覧をコンソールに表示する
// ・エラーハンドリングあり
// ・fetch URL:
//   ユーザー: "https://jsonplaceholder.typicode.com/users/1"
//   投稿: "https://jsonplaceholder.typicode.com/posts?userId=1"

async function loadData(){
    try{
        const[user, posts] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users/1")
            .then(result => result.json()),
            fetch("https://jsonplaceholder.typicode.com/posts?userId=1")
            .then(result => result.json())
        ]);
        
        const postTitles = posts.map(post => post.title);

        console.log(user.name);
        console.log(postTitles);

    }catch(err){
        console.log(err);
    }
}

loadData();

export {};