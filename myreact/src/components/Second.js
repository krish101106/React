import React from 'react'

const second = (props) => {
    return (
        <div>
            <h1>Parent details are</h1>
            <p>Name:{props.name}</p>
            <p>Contact:{props.contact}</p>
        </div>
    )
}

export default second
