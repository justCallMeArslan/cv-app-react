import "./Summary.css"


export default function Summary({ summary, setSummary, isPreview }) {

    function handleSummary(e) {
        setSummary(e.target.value);
    }

    if (isPreview) {
        return (
            <section>
                <main>
                    <h2>Professional Summary</h2>
                    <p>{summary}</p>
                </main>
            </section>

        )
    }

    return (
        <section>
            <h2>Professional Summary</h2>
            <textarea
                className="summary-textarea"
                value={summary}
                onChange={handleSummary}
                placeholder="Describe your professional summary..."
                rows={8}
            />
        </section>
    )
}