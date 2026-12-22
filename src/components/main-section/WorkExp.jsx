import { useState } from "react";
import "./WorkExp.css"


export default function Experience({
    workExpirience, setWorkExpirience, isPreview }) {

    const [colapsedId, setCollapsedId] = useState(null);

    function addNewExperience() {
        return {
            id: ,
            title: "",
            company: "",
            city: "",
            country: "",
            startDate: "",
            isCurrent: false,
            endDate: "",
            description: ""
        }
    }
}
