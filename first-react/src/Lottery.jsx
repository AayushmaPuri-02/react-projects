import { useState } from "react";
import { genTicket,sum } from "./helper";
import TicketNum from "./TicketNum";
import Ticket from "./Ticket";


export default function Lottery({n=3, winCondition}){
    let [ticket, setTicket]= useState(() => genTicket(n));
    // let isWinning = sum(ticket) === winningSum;
    let isWinning = winCondition(ticket);

    let buyTicket = ()=>{
        setTicket(genTicket(n));
    }
    return (
        <div>
            <p>Lottery Game</p>
            <br /><br /><br />
            <Ticket ticket={ticket}></Ticket>
            <button onClick={buyTicket}>Generate new ticket</button>
            <p>{isWinning && "congratulation you won"}</p>
        </div>
    )
}