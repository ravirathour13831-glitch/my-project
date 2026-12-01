import React from 'react'

function ComponentB({ user, setUser }) {
  return (
    <div>
      <div>Hello user: {user}</div>

      {/* <button onClick={() => setUser("hariom")}>
        Change Name
      </button> */}
      <input type="text" onChange={(e)=> setUser(e.target.value)} name="" id="" />
    </div>
  )
}

export default ComponentB