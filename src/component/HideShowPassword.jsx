import React, { useState } from 'react';
import { FaEyeSlash, FaEye } from "react-icons/fa";


const HideShowPassword = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordVisible(prev => !prev)
  }

  const handleSubmit = () => {

  }

  return (
    <div>
      <form action="">
        <label htmlFor="">Email</label><br />
        <input type="text" placeholder='Enter Your Email' /> <br />
        <label>Password</label>
        <input type="text" placeholder='Enter Your Password' 
        type={passwordVisible ? 'text' : 'password'}/>
        <span onClick={togglePasswordVisibility} style={{ cursor: 'pointer', marginLeft: '8px' }}>
          {passwordVisible ? <FaEye/> : <FaEyeSlash/>}
        </span>
       
      </form>
    </div>
  )
}

export default HideShowPassword