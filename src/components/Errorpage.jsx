import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./errorpage.css"

function Errorpage() {
  const navigate=useNavigate();
  return (
    <div id='error'>
      <h1 id='not'>404 Page Is Not Found...!</h1>
      <button onClick={()=>{navigate("/")}} id='go'>Go Back→</button>
    </div>
  )
}

export default Errorpage
