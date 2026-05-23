// 以下の条件でコードを書いてください。
//
// ・ユーザー情報と投稿一覧を Promise.all で同時取得する
// ・投稿の中から userId が1のものを絞り込む
// ・ユーザー名と絞り込み後の投稿件数をコンソールに表示する
// ・エラーハンドリングあり
// ・fetch URL:
//   ユーザー: "https://jsonplaceholder.typicode.com/users/1"
//   投稿: "https://jsonplaceholder.typicode.com/posts"

async function loadData(){
    try{
        const [user, posts] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users/1")
            .then(result => result.json()),
            fetch("https://jsonplaceholder.typicode.com/posts")
            .then(result => result.json())
        ]);

        const filterPosts = posts.filter(post => post.userId ===1);

        console.log(user.name);
        console.log(filterPosts.length);
    }catch(err){
        console.log(err);
    }
}

loadData();

export {};