import React from 'react'

export const Dark = () => {
    const [darkMode,setDarkMode]=useState(false);
  return (
    <div style={{background
        :darkMode ? "black" : "white",
        color:darkMode ? "white" : "black",
        padding:"10px",
        border:"1px solid black"
    }}>
        <button>Switch to Dark</button>
        <p>You are in Light mode</p>
    </div>
  )
}
