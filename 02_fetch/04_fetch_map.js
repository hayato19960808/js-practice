// 問題：
// 以下のURLから投稿一覧を取得して
// タイトルだけを配列にしてコンソールに表示してください。
// URL: "https://jsonplaceholder.typicode.com/posts"

async function getPosts(){
    const result = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await result.json();

    console.log(posts.map(post => post.title));
}

getPosts();