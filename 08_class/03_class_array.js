// 以下の条件でクラスを書いてください。
//
// ・TodoListクラスを作る
// ・todos をプロパティに持つ（初期値は空の配列）
// ・add(todo) メソッドでtodosにtodoを追加する
// ・remove(todo) メソッドでtodosからtodoを削除する
// ・show() メソッドでtodosの中身を全て表示する
//
// インスタンスを1つ作って
// add("買い物") → add("勉強") → add("運動")
// → show() → remove("勉強") → show()
// の順で呼び出す

class TodoList {
    constructor(){
        this.todos = [];
    }

    add(todo){
        this.todos.push(todo);
    }

    remove(todo){
        this.todos = this.todos.filter(item => item !== todo)
    }

    show(){
        console.log(this.todos);
    }
}

const taskMaster = new TodoList;
taskMaster.add("買い物");
taskMaster.add("勉強");
taskMaster.add("運動");
taskMaster.show();
taskMaster.remove("勉強");
taskMaster.show();
