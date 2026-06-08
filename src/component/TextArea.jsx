import React, { useState } from 'react'

const TextArea = () => {
    const [text, setText] = useState('');

    const handleText = (e) => {
setText(e.target.value);
    }
    
  return (
    <div style={{padding:'1rem'}}>
        <textarea value={text} onChange={handleText} rows={6} cols={40} />
        <p>CharacterS: {text.length}</p>

    </div>   
  )
}

export default TextArea