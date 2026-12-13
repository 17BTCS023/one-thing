import { PageHeaderProps } from "@/types/interfaces/PageHeaderProps";
import { HabitCheckbox } from "./HabitCheckbox";


export function PageHeader( { title, subtitle} : PageHeaderProps ) {
    return (
        <>
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}

            <HabitCheckbox label="Gym" />
            <HabitCheckbox label="DSA" />

        </>
    );
}