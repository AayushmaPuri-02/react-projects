import { useState } from "react";
import {useFormik} from "formik";

export default function Commentform({addNewComment}){
    let [formData, setFormData] = useState({
        username : "",
        remark : "",
        rating : 5
    })
    function handelInputChange(e){
        setFormData((currData)=>{
            return {...currData, [e.target.name]: e.target.value}
        })
    }
    function handleSubmit(e){
        e.preventDefault();
        console.log(formData);
        addNewComment(formData)
        setFormData({ username : "", remark : "", rating : 5})
    }
    return(
        <>
        <form action="" onSubmit={handleSubmit}>
            <label htmlFor="username">Enter your username : </label>
            <input type="text" id="username" placeholder="@jk" name="username" value={formData.username} onChange={handelInputChange}/>
            <br /><br /><br />
            <label htmlFor="remark">Please leave a remark : </label>
            <textarea type="text" id="remark" placeholder="loved the product" name="remark" value={formData.remark} onChange={handelInputChange}/>
            <br /><br /><br />
            <label htmlFor="rating">Rate the product  : </label>
            <input type="number" id="rating" min={1} max={5} name="rating" value={formData.rating} onChange={handelInputChange}/>
            <br /><br /><br />
            <button>Submit</button>
        </form>
        </>
    )
}