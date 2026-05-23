// ============================================
// 問題: APIからユーザーデータを取得して名前を表示してください
// ============================================

async function getUser() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const data = await response.json();
    console.log(data.name);
  } catch(err) {
    console.log(err);
  }
}

getUser();


// ============================================
// 問題: APIからユーザー一覧を取得して名前だけの配列を作ってください
// ============================================

async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    const names = users.map(user => user.name);
    console.log(names);
  } catch(err) {
    console.log(err);
  }
}

getUsers();
