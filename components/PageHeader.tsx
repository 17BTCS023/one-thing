import { PageHeaderProps } from "@/types/interfaces/PageHeaderProps";
import HabbitCheckbox from "./HabbitCheckbox";

export function PageHeader( { title, subtitle} : PageHeaderProps ) {
    return (
        <>
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}

            <HabbitCheckbox label="Gym" />

        </>
    );
}