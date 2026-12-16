import { useState } from "react"

function ShowDetails() {
    return (
        <>
            <p>This apperes only when 'display' is set to true</p>
        </>
    )
}

export default function ConditionalRendering() {

    const [show, setShow] = useState(false)
    const [display, setDisplay] = useState(false)

    return (
        <>
            <h1>Conditional Rendering</h1>
            <p>The 'show' is set to {show ? "true" : "false"}</p>
            <button onClick={() => setShow(!show)}>change Show</button>


            <button onClick={() => setDisplay(!display)}>
                {display ? "hide" : "show"} details
            </button>
            {display && <ShowDetails />}

        </>
    )
}

