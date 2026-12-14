const habitsNames = ["Gym", "Learning", "Skin Care"];
const state = [false, false, false];

const habitsDiv = document.getElementById('habits');

function handleClick(e){
    console.log(e.target.id);
}

function habits(habitsNames){
    for(let i = 0 ; i < habitsNames.length ; i++){
        const habitItem = `
            <div id=${habitsNames[i]}>
                <input type="checkbox" id="${habitsNames[i]}">
                <label for="${habitsNames[i]}">${habitsNames[i]}</label>
                <button onclick={() => handleClick(e)} >Toggle</button>
            </div>
        `;
        habitsDiv.insertAdjacentHTML("beforeend", habitItem);
    };

}


habits(habitsNames);