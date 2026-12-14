import "./ComponentSection.css";

import ButtonCard from "./ButtonCard";
import CounterCard from "./CounterCard";
import TodoCard from "./TodoCard";
import FormCard from "./FormCard";
import ModalCard from "./ModalCard";

function ComponentSection() {
    return (
        <section className="component-section">
            <ButtonCard />
            <CounterCard />
            <TodoCard />
            <FormCard />
            <ModalCard />
        </section>
    );
}

export default ComponentSection;