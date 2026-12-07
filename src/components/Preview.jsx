import PersonalInfoForm from "./header/PersonalInfoForm";

export default function Preview({ personalInfo }) {
    return (
        <article className="preview">
            <PersonalInfoForm
                personalInfo={personalInfo}
                isPreview={true} />
        </article>
    )
}