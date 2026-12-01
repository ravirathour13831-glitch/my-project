import React, { useState } from 'react'
import ComponentA from './componentA'
import ComponentB from './componentB'

function Component() {

    const [user, setUser] = useState("ravi")

    return (
        <div>
            <div>NAME: {user}</div>

            <ComponentA user={user} />
            <ComponentB user={user} setUser={setUser} />
        </div>
    )
}

export default Component