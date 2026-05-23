// 問題：
// 以下のURLからユーザー情報を取得して
// ユーザーの name と email をコンソールに表示してください。
// URL: "https://jsonplaceholder.typicode.com/users/1"

async function getUserInfo(){
    const result = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const user = await result.json();
    console.log(`ユーザー名 ${user.name} Email ${user.email}`)
}

getUserInfo();