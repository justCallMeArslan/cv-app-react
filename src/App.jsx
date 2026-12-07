import { useState } from "react";
import CVBuilder from "./components/CVBuilder";

export default function App() {
    const [isPreview, setIsPreview] = useState(false);


    return (
        <div>
            <button
                onClick={() => setIsPreview(!isPreview)}>
                {isPreview ? "Edit CV" : "Preview CV"}
            </button>

            <CVBuilder isPreview={isPreview} />
        </div>
    );
}
