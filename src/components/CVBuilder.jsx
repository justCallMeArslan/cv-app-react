import { useState } from "react";
import PersonalInfoForm from "./header/PersonalInfoForm";
import Preview from "./Preview";
import ImageAction from "./actions/ImageAction";


export default function CVBuilder({ isPreview }) {
    const [personalInfo, setPersonalInfo] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        linkedIn: ""
    });

    const [image, setImage] = useState(null);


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
                    image={image}
                />
                ) : (
                    <>
                        <PersonalInfoForm
                            personalInfo={personalInfo}
                            setPersonalInfo={setPersonalInfo}
                        />
                    </>
                )
            }
        </div>
    )
}