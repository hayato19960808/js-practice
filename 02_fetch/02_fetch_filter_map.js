// ============================================
// 問題: APIから投稿一覧を取得してuserIdが偶数のタイトルだけ表示してください
// ============================================

async function getPostEven() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
    console.log(posts
      .filter(post => post.userId % 2 === 0)
      .map(post => post.title)
    );
  } catch(err) {
    console.log(err);
  }
}

getPostEven();


// ============================================
// 問題: APIからユーザー一覧を取得してidが5以上のユーザーの名前とメールを表示してください
// ============================================

async function getUserInfo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    console.log(users.filter(user => user.id >= 5).map(user => user.name));
    console.log(users.filter(user => user.id >= 5).map(user => user.email));
  } catch(err) {
    console.log(err);
  }
}

getUserInfo();


// ============================================
// 問題: APIから投稿一覧を取得して最初の5件のタイトルと本文を表示してください
// ============================================

async function getPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
    console.log(posts.filter((_, index) => index < 5).map(post => post.title));
    console.log(posts.filter((_, index) => index < 5).map(post => post.body));
  } catch(err) {
    console.log(err);
  }
}

getPosts();
