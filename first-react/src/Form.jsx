import { useState } from "react";

export default function Form(){
    let [formData, setFormData] = useState({
        fullname : "",
        username : "",
          password : ""
    });
    function handleInputChange(e){
        // let fieldName = e.target.name;
        // let newValue = e.target.value;
        console.log(fieldName);
        setFormData((currData)=>{
            // return {...currData, [fieldName] : newValue}
            return {...currData, [e.target.name] : e.target.value}
        })
        
        
    }
    function handleSubmit(e){
        e.preventDefault();
        setFormData({
        fullname : "",
        username : "",
        password : ""
    })
    }
    return(
        <>
        <form action="" onSubmit={handleSubmit}>
        <label htmlFor="fullName" >Full Name</label>
        <input type="text" placeholder="enter your full name"  value={formData.fullname} onChange={handleInputChange} id="fullName" name="fullname"/>
        <br /><br />
        <label htmlFor="username" >User Name</label>
        <input type="text" placeholder="enter your full name"  value={formData.username} onChange={handleInputChange} id="username" name="username"/>
        <br />
        <label htmlFor="password" >User Name</label>
        <input type="password" placeholder="enter password"  value={formData.password} onChange={handleInputChange} id="password" name="password"/>
        <br />
        <button type="submit">submit</button>
        <br />
        </form>
        </>
    )
}