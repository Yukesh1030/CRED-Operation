import React,{useRef, useState} from 'react'

const FieldUseState = () => {
    const [name, setName] = useState('react');
  return (
    <div>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)}/>
        <h1>{name}</h1>
        {/* <select name="" id="">
            <option value="apple">Apple</option>
            <option value="banana">Banana</option>
            <option value="orange">Orange</option>
        </select> */}
        <button>Submit</button>
    </div>
  )
}

export default FieldUseState