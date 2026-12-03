import { useState } from "react";
import ImageAction from "./components/actions/ImageAction";
import PersonalInfoForm from "./components/header/PersonalInfoForm";
import Preview from "./components/Preview";

export default function App() {
    const [isPreview, setIsPreview] = useState(false);


    

    return (
        <div>
            <button
                onClick={() => setIsPreview(!isPreview)}>
                {isPreview ? "Edit CV" : "Preview CV"}
            </button>

            {isPreview ? (
                <Preview />
            ) : (<>
                <ImageAction />
                <PersonalInfoForm />
            </>)}
        </div>
    );
}
