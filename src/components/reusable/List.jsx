import { useState } from "react"

function Input(type, name, value, onChange) {
    return (
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
        />
    )
}


export default function List() {

    const [input, setInput] = useState("");

    function handleInputChange(e) {
        setInput(e.target.value)
    }
    function handleInputRemoval(e) {
        setInput(e.target)
    }

    function createListElement() {
        <li>
            <Input
                className="input-group"
                type="text"
                value={input}
                onChange={handleInputChange}
            />
        </li>
    }

    return (
        <ul>
            <button
                type="button"
                onClick={createListElement}
            >+
            </button>

        </ul>
    )
}


// modal or keep it as div?!