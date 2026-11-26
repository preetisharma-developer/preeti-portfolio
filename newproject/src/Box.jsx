import React from 'react'

function Box(props) {
  return (
    <div>

        <h1>this box file</h1>

        <input type="text" onChange={(e)=> props.setNaiime(e.target.value)} />

        <h1>{props.name}</h1>
      
    </div>
  )
}

export default Box
