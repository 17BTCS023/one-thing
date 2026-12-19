const habitsNames = [
    {id: "Gym", label : "Gym", isChecked: true},
    {id: "Learning", label : "Learning", isChecked: false},
    {id: "Skin Care", label : "Skin Care", isChecked: false}
];

const habitsDiv = document.getElementById('habits');

window.handleToggle = function(e){
    console.log(e);
}

function habits(habitsNames){
    for(let i = 0 ; i < habitsNames.length ; i++){
        const habitItem = `
            <div id="${habitsNames[i].id}-div">
                <input 
                    type="checkbox" 
                    id="${habitsNames[i].id}"
                    checked=${habitsNames[i].isChecked}
                />
                <label 
                    for="${habitsNames[i].id}"
                    >
                        ${habitsNames[i].label}
                </label>
                <button id="${habitsNames[i].id}-btn" onclick={handleToggle(e)}> Toggle </button>
            </div>
        `;
        habitsDiv.insertAdjacentHTML("beforeend", habitItem);
        document.getElementById()
    };

}


habits(habitsNames);