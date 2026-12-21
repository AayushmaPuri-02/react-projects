import "./Header.css"
export default function Header({list}){
    const totalJobs = list.length;
    const totalInterships = list.filter(el=>el.type=='Internship').length;
    const fullTime = list.filter(el=>el.type=='Full-time').length;
    
    //console.log(list);
    return(
        <div className="header">
        <h2 className="head-stat">job stat</h2>
        <div className="stat">
            <p>total jobs : {totalJobs}</p>
        <p>toal internship : {totalInterships}</p> 
        <p>total fulltime :{fullTime} </p>
        </div>
            
           </div>
    )
}