//Then / Promise-kedja

//Alternativ 1
// fetch('https://jsonplaceholder.typicode.com/todos/1')
// .then((response) => response.json())
// .then((data) => console.log(data));


let getData = async () => {

    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/todos/');
        let data = await response.json();

        let todos = document.querySelector("#todos");

        data.forEach(todo => {
            let li = document.createElement("li");
            li.innerText = todo.title;
            todos.append(li);
        })
    } catch(err) {
        alert("Något gick fel! Kunde inte visa ut data." + err);
    }

}

getData();

// console.log(data);

//Asynkron Javascript





// fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json))
