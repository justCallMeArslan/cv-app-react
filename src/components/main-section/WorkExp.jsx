import { useState } from "react";
import formatDate from "../utils/formatDate";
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

    const [collapsedId, setCollapsedId] = useState(null);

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
        let name = e.target.name;
        let value = e.target.value;

        if (e.target.type === "checkbox") {
            value = e.target.checked
        }

        setWorkExperience(prev =>
            prev.map(experience =>
                experience.id === experienceId ?
                    {
                        ...experience,
                        [name]: value
                    } :
                    experience
            )
        )
    }

    function toggleExperience(experienceId) {
        collapsedId === experienceId
            ? setCollapsedId(null)  // it will make collapse  by setting collapsedId to null
            : setCollapsedId(experienceId)

    }

    function handleRemoveExperience(experienceId) {
        setWorkExperience(prev => (prev.filter(experience => experience.id !== experienceId)))

        if (collapsedId === experienceId) {
            setCollapsedId(null);
        }
    }



    if (isPreview) {
        return (
            <section>
                <h2>Work Experience</h2>
                {workExperience.map(experience => (
                    <div key={experience.id}>
                        <h3>{`
                            ${experience.title} at
                            ${experience.company},
                            ${experience.city},
                            ${experience.country} —
                            ${formatDate(experience.startDate)} -
                            ${experience.isCurrent ?
                                "Present" :
                                formatDate(experience.endDate)}`}
                        </h3>
                        <ul>
                            {experience.description
                                .split("\n")
                                .map(line => line.trim())
                                .filter(line => line !== "")
                                .map((line, index) => (
                                    <li key={index}>{line}</li>
                                ))}
                        </ul>
                    </div>
                ))}

            </section >
        )
    }

    return (
        <div>
            <h2>Work experience</h2>
            <p>Start with the most recent experience</p>
            <button type="button" onClick={addNewExperience}>
                Add work experience
            </button>
            {workExperience.map(experience => (
                <section key={experience.id} className="input-group">
                    <div className="experience-expandable">
                        <button type="button" onClick={() => toggleExperience(experience.id)}>
                            {experience.title || "New experience"}
                        </button>
                        <button type="button" onClick={() => handleRemoveExperience(experience.id)}> Remove </button>
                    </div>

                    {collapsedId === experience.id && (
                        <div className="experience-input-group">
                            <label htmlFor={`${experience.id}-title`}>Job title:</label>
                            <Input
                                id={`${experience.id}-title`}
                                className="input-field"
                                type="text"
                                name="title"
                                value={experience.title}
                                onChange={(e) => handleExperienceChange(e, experience.id)}
                            />
                            <label htmlFor={`${experience.id}-company`}>Company name:</label>
                            <Input
                                id={`${experience.id}-company`}
                                className="input-field"
                                type="text"
                                name="company"
                                value={experience.company}
                                onChange={(e) => handleExperienceChange(e, experience.id)}
                            />
                            <label htmlFor={`${experience.id}-city`}>City:</label>
                            <Input
                                id={`${experience.id}-city`}
                                className="input-field"
                                type="text"
                                name="city"
                                value={experience.city}
                                onChange={(e) => handleExperienceChange(e, experience.id)}
                            />
                            <label htmlFor={`${experience.id}-country`}>Country:</label>
                            <Input
                                id={`${experience.id}-country`}
                                className="input-field"
                                type="text"
                                name="country"
                                value={experience.country}
                                onChange={(e) => handleExperienceChange(e, experience.id)}
                            />
                            <label htmlFor={`${experience.id}-startDate`}>Start date:</label>
                            <Input
                                id={`${experience.id}-startDate`}
                                className="input-field"
                                type="date"
                                name="startDate"
                                value={experience.startDate}
                                onChange={(e) => handleExperienceChange(e, experience.id)}
                            />
                            <div className="checkbox-input">
                                <label htmlFor={`${experience.id}-isCurrent`}>Is it your current job?:</label>
                                <Input
                                    id={`${experience.id}-isCurrent`}
                                    className="input-field"
                                    type="checkbox"
                                    name="isCurrent"
                                    checked={experience.isCurrent}
                                    onChange={(e) => handleExperienceChange(e, experience.id)}
                                />
                            </div>

                            {!experience.isCurrent && (
                                <div className="end-date">
                                    <label htmlFor={`${experience.id}-endDate`}>End date:</label>
                                    <Input
                                        id={`${experience.id}-endDate`}
                                        className="input-field"
                                        type="date"
                                        name="endDate"
                                        value={experience.endDate}
                                        onChange={(e) => handleExperienceChange(e, experience.id)}
                                    />
                                </div>
                            )}

                            <label htmlFor={`${experience.id}-description`}> Description:</label>
                            <textarea
                                id={`${experience.id}-description`}
                                className="input-field exp-description-field"
                                name="description"
                                value={experience.description}
                                onChange={(e) => handleExperienceChange(e, experience.id)}
                                rows={5}
                                placeholder={"Describe your achievements\nand responsibilities.\nType each on a new line."}
                            />

                        </div>


                    )}

                </section>
            ))}
        </div>
    )

}
