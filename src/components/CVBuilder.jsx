import { useState } from "react";
import PersonalInfoForm from "./header/PersonalInfoForm";
import Preview from "./Preview";
import ImageAction from "./actions/ImageAction";
import Summary from "./main-section/Summary";
import Experience from "./main-section/WorkExp";


export default function CVBuilder({ isPreview }) {
    const [personalInfo, setPersonalInfo] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        linkedIn: ""
    });

    const [image, setImage] = useState(null);
    const [summary, setSummary] = useState("");
    const [workExperience, setWorkExperience] = useState([]);


    return (

        <div>
            <ImageAction
                image={image}
                setImage={setImage}
                isPreview={isPreview}
            />

            {isPreview ?
                (<Preview
                    personalInfo={personalInfo}
                    summary={summary}
                    workExperience={workExperience}
                />
                ) : (
                    <>
                        <PersonalInfoForm
                            personalInfo={personalInfo}
                            setPersonalInfo={setPersonalInfo}
                        />
                        <Summary
                            summary={summary}
                            setSummary={setSummary}
                        />
                        <Experience
                            workExperience={workExperience}
                            setWorkExperience={setWorkExperience}
                        />
                    </>
                )
            }
        </div>
    )
}