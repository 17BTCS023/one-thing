const habitsNames = [
    {id: "Gym", label : "Gym", isChecked: true},
    {id: "Learning", label : "Learning", isChecked: false},
    {id: "Skin Care", label : "Skin Care", isChecked: false}
];

const habitsDiv = document.getElementById("habits");

window.handleToggle = function(event){
    console.log(event.target.id);

    // extract id 
    const currentId = event.target.id.split('-btn');
    console.log(currentId[0]);

    // find the isChecked status in array 
    const arrayItem = habitsNames.find((item) => item.id === currentId[0]);
    // find the element to be updated 
    const currentElement = document.getElementById(arrayItem.id);
    // update the element 
    if(arrayItem.isChecked){
        currentElement.removeAttribute('checked');
    }else{
        currentElement.setAttribute('checked','');
    }

}

function habits(habitsNames){
    for(let i = 0 ; i < habitsNames.length ; i++){
        const habitItem = `
            <div class="habit-item">
                <input 
                    type="checkbox" 
                    id="${habitsNames[i].id}"
                    ${habitsNames[i].isChecked ? 'checked': ''}
                />
                <label 
                    for="${habitsNames[i].id}"
                    >
                        "${habitsNames[i].label}"
                </label>
                <button id="${habitsNames[i].id}-btn" onclick="handleToggle(event)"> Toggle </button>
            </div>
        `;
        habitsDiv.insertAdjacentHTML("beforeend", habitItem);
        // document.getElementById()
    };

}


habits(habitsNames);