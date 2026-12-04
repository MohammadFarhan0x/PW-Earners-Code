import React, { memo } from 'react'

const ChildComponent = memo(function ({printHello}) {
    console.log("child Component re-render");
    return (
        <div>
            ChildComponent
            <br />
            <button onClick={printHello}>Print Hello in console</button>
        </div>
    )
})

export default ChildComponent;
