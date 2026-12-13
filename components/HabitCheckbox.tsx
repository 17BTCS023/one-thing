"use client";
import { useState } from "react";
import { HabitCheckboxProps } from "@/types/interfaces/HabitCheckboxProps";

export function HabitCheckbox({label} : HabitCheckboxProps){
    const [isChecked, setIsChecked] = useState(false);

    return (<>
        <div>
            <input 
            type="checkbox" 
            id={label} 
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
            style={{accentColor : isChecked ? "green" : "grey"}} 
            />
        <label 
            htmlFor={label}
            style={{color : isChecked ? "green" : "grey"}} >
                {label}
        </label>
        </div>
    </>)
}