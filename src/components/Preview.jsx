import PersonalInfoForm from "./header/PersonalInfoForm";
import Summary from "./main-section/Summary";

export default function Preview({ personalInfo, summary }) {
    return (
        <article className="preview">
            <PersonalInfoForm
                personalInfo={personalInfo}
                isPreview={true} />
            <Summary
                summary={summary}
                isPreview={true}
            />
        </article>
    )
}