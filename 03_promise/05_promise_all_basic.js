// 以下の条件でコードを書いてください。
//
// ・fetchUser と fetchPosts を Promise.all で同時実行する
// ・ユーザー名と投稿数をコンソールに表示する
// ・エラーハンドリングあり
// ・fetch URL:
//   ユーザー: "https://jsonplaceholder.typicode.com/users/1"
//   投稿: "https://jsonplaceholder.typicode.com/posts?userId=1"

function fetchUser() {
  return fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(res => res.json());
}

function fetchPosts() {
  return fetch("https://jsonplaceholder.typicode.com/posts?userId=1")
    .then(res => res.json());
}

async function loadData() {
  try {
    const [user, posts] = await Promise.all([
      fetchUser(),
      fetchPosts(),
    ]);
    console.log("ユーザー名:", user.name);
    console.log("投稿数:", posts.length);
  } catch(err) {
    console.log(err);
  }
}

loadData();

export {};