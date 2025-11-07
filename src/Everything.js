
import React, { useState } from "react";
import { useEffect } from "react";
import {link} from 'react-router-dom'
import axios from 'axios';



const Everything = () => {
    const [name,setname]=useState()
    const [email,setemail]=useState()
    const [password,setpassword]=useState()
    
    const Handlesubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:5',{name,email})
    .then(result=>console.log(result))
    .catch(err=>console.log(err))
    
    }
    
  return (
    <div className="d-flex justify-content-center bg-secondary vh-100">
        <div className="bg-white p-3 rounded  w-25">
            <h1>ORDER PAGE</h1>
        <form onChange={Handlesubmit}>
            <div className="mb-3">
                <label htmlFor="email">
                <strong> Name</strong>
                </label>
                <input
                type="text"
                placeholder="enter yourname"
                autoComplete="off"
                name="email"
                className="form-control rounded-0"
                />
            </div>
             <div className="mb-3">
                <label htmlFor="email">
                <strong> email</strong>
                </label>
                <input
                type="text"
                placeholder="enter email"
                autoComplete="off"
                name="email"
                className="form-control rounded-0"
                />
            </div>
            <div className="mb-3">
                <label htmlFor="email">
                <strong> password</strong>
                </label>
                <input
                type="text"
                placeholder="enter password"
                autoComplete="off"
                name="email"
                className="form-control rounded-0"
                />
            </div>
            <button type="submit"  className="btn btn-success w-100 rounded-0">
                submit
            </button>

</form>
        </div>


    </div>
  )
}

export default Everything