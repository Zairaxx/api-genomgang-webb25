// Add player button
let addPlayer = document.querySelector("#addPlayer");

// Team Name Input
let teamNameInput = document.querySelector("#teamNameInput");

//Change Team Name-button
let changeNameBtn = document.querySelector("#changeName");

changeNameBtn.addEventListener("click", () => {
    let currentTeam = document.querySelector("[name='team']:checked");
    document.querySelector(`h2#team${currentTeam.value}Name`).innerText = teamNameInput.value;
})

addPlayer.addEventListener("click", async () => {
    let currentTeam = document.querySelector("[name='team']:checked");
    console.log(document.querySelector(`ul#team${currentTeam.value}List`).children.length);
    if(document.querySelector(`ul#team${currentTeam.value}List`).children.length < 5){
    
        //Hämtar användare
        let response = await fetch("https://randomuser.me/api");
        let data = await response.json();
        let user = data.results[0];

        //Skapa ett list-item
        let li = document.createElement("li");
        li.innerText = user.login.username;

        //Lägg till i laglistan
        document.querySelector(`#team${currentTeam.value}List`).append(li);
        
    } else {
        alert("Maxgräns nådd!")
    }
})