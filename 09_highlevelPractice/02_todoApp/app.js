//TodoList クラスを作る
//todos をプロパティに持つ（初期値は空の配列）
//add(todo) メソッドでtodosに追加してDOMに反映する
//remove(id) メソッドでtodosから削除してDOMに反映する
//各todoには一意のidをつける（Date.now() を使う）
//追加ボタンをクリックしたらタスクを追加する
//空チェックあり
//削除ボタンを各liに追加する

class TodoList {
    constructor(){
        this.todos = [];
    }

    add(todo){
        this.todos.push({
            id: Date.now(),
            text: todo
        });
    }

    remove(id){
        this.todos = this.todos.filter(todo => todo.id !== id);
    }
}

const input = document.getElementById("input");
const btn = document.getElementById("addBtn");
const list = document.getElementById("list");
const nityuTodo = new TodoList();

btn.addEventListener("click", () => {
    if(!input.value) return;

    const id = Date.now();
    nityuTodo.add({ id: id, text: input.value });
    const li = document.createElement("li");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent ="削除";

    deleteBtn.addEventListener("click", () => {
        nityuTodo.remove(id);
        list.removeChild(li);
    })

    li.textContent = input.value;
    li.appendChild(deleteBtn);
    list.appendChild(li);
    
    input.value = "";
});