//
//MovieList クラスを作る
//movies をプロパティに持つ（初期値は空の配列）
//add(movie) メソッドで以下のオブジェクトを追加してDOMに反映
//
//javascript  {
//    id: Date.now(),
//    title: "タイトル",
//    rating: 3,
//    comment: "コメント"
//  }
//
//remove(id) メソッドで削除してDOMに反映
//登録ボタンをクリックしたら追加する
//空チェックあり（全部の入力欄）
//評価が1未満または5より大きい場合は「評価は1〜5で入力してください」
//カードに以下を表示する
//
//h2でtitle
//pで「評価：★★★☆☆」のように星で表示
//pでcomment
//削除ボタン
//

const titleInput = document.getElementById("titleInput");
const ratingInput = document.getElementById("ratingInput");
const commentInput = document.getElementById("commentInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

class Movie {
    constructor(){
        this.movies = [];
    }

    add(movie){
        this.movies.push(movie);
    }

    remove(id){
        this.movies = this.movies.filter(movie => movie.id !== id);
    }
}

const movieReview = new Movie();

addBtn.addEventListener("click", () => {
    if(!titleInput.value || !ratingInput.value || !commentInput.value){
        window.alert("全ての項目を入力してください。");
        return;
    }

    if(ratingInput.value < 1 || ratingInput.value > 5){
        window.alert("評価は1〜5で入力してください");
        return;
    }
    
    const card = document.createElement("div");
    const title = document.createElement("h2");
    title.textContent = titleInput.value;
    const star = document.createElement("p");
    for(let i = 0;i < ratingInput.value;i++){
        star.textContent = star.textContent + "⭐️";
    }
    const comment = document.createElement("p");
    comment.textContent = commentInput.value;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";
    deleteBtn.className = "deleteBtn";
    const id = Date.now();
    const ary = {id: id, title: titleInput.value, rating: ratingInput.value, comment:commentInput.value}
    movieReview.add(ary);

    deleteBtn.addEventListener("click", () => {
        movieReview.remove(id);
        list.removeChild(card);
    });

    card.appendChild(title);
    card.appendChild(star);
    card.appendChild(comment);
    card.appendChild(deleteBtn);
    
    list.appendChild(card);

    titleInput.value = "";
    ratingInput.value = "";
    commentInput.value = "";
});