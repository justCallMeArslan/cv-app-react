import { useState } from "react";
import "./WorkExp.css"


function Input({ id, className, type, name, value, checked, onChange }) {
    return (
        <input
            id={id}
            className={className}
            type={type}
            name={name}
            value={value}
            checked={checked}
            onChange={onChange}
        />
    )
}


export default function Experience({
    workExperience, setWorkExperience, isPreview }) {

    const [colapsedId, setCollapsedId] = useState(null);

    function createExperience() {
        return {
            id: crypto.randomUUID().slice(0, 10),
            title: "",
            company: "",
            city: "",
            country: "",
            startDate: "",
            isCurrent: false,
            endDate: "",
            description: ""
        }
    }

    function addNewExperience() {
        const newExperience = createExperience();

        setWorkExperience(prev => [...prev, newExperience]);
        setCollapsedId(newExperience.id);
    }

    function handleExperienceChange(e, experienceId) {
        setWorkExperience(prev =>
            prev.map(experience =>
                experience.id === experienceId ?
                    {
                        ...experience,
                        [e.target.name]: e.target.value
                    } :
                    experience
            )
        )
    }

    return (
        <div>
            <h2>Work experience</h2>
            <button type="button" onClick={addNewExperience}>
                Add work experience
            </button>
            {workExperience.map(experience => (
                <section key={experience.id}>
                    <Input
                        id={`${experience.id}-title`}
                        className="input-field"
                        type="text"
                        name="title"
                        value={experience.title}
                        onChange={(e) => handleExperienceChange(e, experience.id)}
                    />
                </section>
            ))}

        </div>
    )

}
