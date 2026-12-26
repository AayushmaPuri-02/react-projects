import TicketNum from "./TicketNum"

export default function Ticket({ticket}){
    return(
        <div>
            {
                ticket.map((el,idx)=>{
                    return <TicketNum num = {el} key={idx}></TicketNum>
                })
            }
        </div>
    )
}