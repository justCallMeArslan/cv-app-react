import { useState } from "react";
import PersonalInfoForm from "./header/PersonalInfoForm";
import Preview from "./Preview";


export default function CVBuilder({ isPreview }) {
    const [personalInfo, setPersonalInfo] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        linkedIn: ""
    });


    return (

        <div>
            {isPreview ?
                (<Preview
                    personalInfo={personalInfo}
                />
                ) : (
                    <PersonalInfoForm
                        personalInfo={personalInfo}
                        setPersonalInfo={setPersonalInfo}
                    />)
            }
        </div>
    )
}