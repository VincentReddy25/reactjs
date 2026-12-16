export default function callingProps() {
    return (
        <>
            <h1>Props</h1>

            <Props name="john" age="23" />
            <PropsDestructuring name="doe" age="54" loc="hyd" dob='1/1' />
            <DefaultProps age="34" />
        </>
    )
}

export function Props(data) {
    return (
        <>
            <h3>Props</h3>
            <p>{data.name} {data.age}</p>
        </>
    )
}



export function PropsDestructuring({ name, age }) {
    return (
        <>
            <h3>Props Destructuring</h3>
            <p>{name} {age}</p>
        </>
    )
}


export function DefaultProps({ name = "user", age }) {
    return (
        <>
            <h3>Default Props</h3>
            <p>{name} {age}</p>
        </>
    )
}
