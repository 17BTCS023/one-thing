"use client";
import { useState } from "react";
import { HabbitCheckboxProps } from "@/types/interfaces/HabbitCheckBoxProps";

function HabbitCheckbox({label} : HabbitCheckboxProps){
    const [isChecked, setIsChecked] = useState(false);

    return <>
        <input 
            type="checkbox" 
            id="todo-checkbox" 
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
            style={{accentColor : isChecked ? "green" : "grey"}} 
            />
        <label 
            htmlFor="todo-checkbox"
            style={{color : isChecked ? "green" : "grey"}} >
                {label}
        </label>
    </>
}

export default HabbitCheckbox;