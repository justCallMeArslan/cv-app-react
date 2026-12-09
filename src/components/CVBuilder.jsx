import { useState } from "react";
import PersonalInfoForm from "./header/PersonalInfoForm";
import Preview from "./Preview";
import ImageAction from "./actions/ImageAction";
import Summary from "./main-section/Summary";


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
                    </>
                )
            }
        </div>
    )
}