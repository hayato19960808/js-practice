// 以下の条件でコードを書いてください。
//
// ・ユーザー情報・投稿一覧・Todo一覧を Promise.all で同時取得する
// ・投稿はuserIdが1のものを絞り込む
// ・Todoは完了済み(completed === true)のものを絞り込む
// ・以下をコンソールに表示する
//   ユーザー名 / 絞り込み後の投稿件数 / 完了済みTodo件数
// ・エラーハンドリングあり
// ・fetch URL:
//   ユーザー: "https://jsonplaceholder.typicode.com/users/1"
//   投稿: "https://jsonplaceholder.typicode.com/posts"
//   Todo: "https://jsonplaceholder.typicode.com/todos"

async function loadAllData(){
    try{
        const [user, posts, todos] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users/1")
            .then(result => result.json()),
            fetch("https://jsonplaceholder.typicode.com/posts")
            .then(result => result.json()),
            fetch("https://jsonplaceholder.typicode.com/todos")
            .then(result => result.json())
        ]);

        const filteredPosts = posts.filter(post => post.userId === 1);
        const completedTodos = todos.filter(todo => todo.completed === true);

        console.log(user.name);
        console.log(filteredPosts.length);
        console.log(completedTodos.length);
    }catch(err){
        console.log(err);
    }

}

loadAllData();

export {};