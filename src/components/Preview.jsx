import PersonalInfoForm from "./header/PersonalInfoForm";
import Summary from "./main-section/Summary";
import Experience from "./main-section/WorkExp";

export default function Preview({ personalInfo, summary, workExperience }) {
    return (
        <article className="preview">
            <PersonalInfoForm
                personalInfo={personalInfo}
                isPreview={true} />
            <Summary
                summary={summary}
                isPreview={true}
            />
            <Experience
                workExperience={workExperience}
                isPreview={true}
            />
        </article>
    )
}