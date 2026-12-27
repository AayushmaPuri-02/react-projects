import "./Comment.css"
import { useState } from "react"
import Commentform from './Commentform.jsx'
export default function Comment(){  
    let [comment , setComment] = useState([{username : "sample", rating : 5, remark :"an ok product"}]);

    let addNewComment = (comment)=>{
        setComment((currComments)=>[...currComments, comment])
    }
    return(
        <div >
            <h4>All comments here: </h4>
        {comment.map((com, idx) => (
        <div className="comment" key={idx}>
          <span>{com.remark}</span> &nbsp; &nbsp;
          <span>rating: {com.rating}</span> &nbsp; &nbsp;
          <br />
          <p>--{com.username}</p>
        </div>
      ))}

      {/* Move Commentform outside the .map() loop */}
      <Commentform addNewComment={addNewComment} />
            
        </div>
    )
}
