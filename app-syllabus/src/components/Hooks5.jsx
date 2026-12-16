// import { useEffect, useState } from "react"

// export default function Cal() {

//     const [count, setCount] = useState(0)

//     const expensiveCalculation = () => {
//         console.log("Calculating...")
//         let result = 0
//         for (let i = 0; i < 1000000000; i++) {
//             result += 1
//         }
//         console.log("Done calculating");
//     }
//     expensiveCalculation()

//     return (
//         <div>
//             <h2>Count: {count}</h2>

//             <button onClick={() => setCount(count + 1)}>
//                 Increase Count
//             </button>
//         </div>
//     )
// }





// import { useState, useMemo, useEffect } from "react"

// export default function Cal() {

//     const [count, setCount] = useState(0)

    // useMemo(() => {
    //     console.log("Calculating...")
    //     let result = 0
    //     for (let i = 0; i < 1000000000; i++) {
    //         result += 1
    //     }
    //     console.log("Done calculating")

    // }, [])
    // useEffect(() => {
    //     console.log("Calculating...")
    //     let result = 0
    //     for (let i = 0; i < 1000000000; i++) {
    //         result += 1
    //     }
    //     console.log("Done calculating")

    // }, [])


//     return (
//         <div>
//             <h2>Count: {count}</h2>

//             <button onClick={() => setCount(count + 1)}>
//                 Increase Count
//             </button>
//         </div>
//     )
// }







import { useState, useMemo, useEffect } from "react"

function App() {

    const [count, setCount] = useState(0)

    useEffect(() => {
        console.log("useEffect executing...")
    }, [count])

    useMemo(() => {
        console.log("useMemo executing...")
    }, [count])

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>
        </div>
    )
}

export default App