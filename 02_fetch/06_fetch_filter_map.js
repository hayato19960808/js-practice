// 問題：
// 以下のURLから投稿一覧を取得して
// userIdが1の投稿だけ絞り込んで
// そのタイトルだけを配列にしてコンソールに表示してください。
// URL: "https://jsonplaceholder.typicode.com/posts"

async function getPosts(){
    const result = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await result.json();

    console.log(posts.filter(post => post.userId === 1).map(post => post.title));
}

getPosts();