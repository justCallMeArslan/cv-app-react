import PersonalInfoForm from "./header/PersonalInfoForm";

export default function Preview() {
    return (
        <article className="preview">
            <PersonalInfoForm isPreview={true} />
        </article>
    )
}