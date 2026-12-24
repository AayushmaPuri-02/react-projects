import {useState} from "react"

function Button({onClicck, children}){
    return(
        <button onClick={onClicck}>
            {children}
        </button>
    )
}

function Toolbar({onPlayMovie, onUploadImage}){
    return(
        <div>
            <Button onClicck={onPlayMovie}>
                Play Movie
            </Button>
            <Button onClicck={onUploadImage} >
                Play something else
            </Button>
        </div>
    )
}
export default function Practice(){
    return(
        <Toolbar onPlayMovie={() => alert('Playing!')} onUploadImage={() => alert('Uploading!')}>
        </Toolbar>
    )
}