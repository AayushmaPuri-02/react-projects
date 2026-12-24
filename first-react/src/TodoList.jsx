import './TodoList.css';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';


export default function TodoList(){
    let [todos, setTodos] = useState(()=>[{task: "sample-task", id: uuidv4(), isDone : false}]);
    let [newTodo, setNewTodo] = useState("");
    let [editTask, setEditTask] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editedTask, setEditedTask] = useState("");

    let updateTodo =(event)=>{
        //console.log(event.target.value);
        setNewTodo(event.target.value);
    }
    let handleAddTodo = ()=>{
        if(newTodo !== ""){
               //setTodos([...todos, {task : newTodo, id:uuidv4() }]);
               const task = { task: newTodo, id: uuidv4() , isDone:false}
        setTodos((prevTodos)=>{ return [...prevTodos,task] })
        setNewTodo("");
        }
     
    }
    let handleTaskDeletion=(id)=>{
        setTodos((prevTodos)=> prevTodos.filter((todo)=> todo.id !=id) );

    }
    let handleUppercase = ()=>{
        //setTodos((prevTodos)=>{  prevTodos.map((todo)=> {return {...prevTodos , task: task.todo.toUppercase()}})})
        //let upper = todos.map((todo)=>todo.task.toUpperCase());
       // console.log(upper);
        setTodos((todos)=>{
            return todos.map((todo)=> {return {...todo, task : todo.task.toUpperCase()}})
        })
    }

    let handleTaskEdit =(id)=>{
        let newArr = todos.map((todo)=>{
            if(todo.id == id){
                return {...todo, task : todo.task.toUpperCase()}
            }
            else{
                return {...todo};
            }
        })
        setTodos(newArr);
        console.log(newArr);
    }

    const handleTaskEditing = (todo) => {
         setEditingId(todo.id);
        setEditedTask(todo.task);
};
const handleSave = (event)=>{
    if(event.key == "Enter"){
        setTodos((prevTodos)=>{
            return prevTodos.map((todo)=>{
                if(todo.id === editingId){
                    return {...todo, task: editedTask}
                }
                else{
                    return todo;
                }
            })
        })
        setEditTask("");
    setEditingId(null);
    }
    
}
let handleMarkAsDone = (todo)=>{
   setTodos((prevTodos)=>{
    return prevTodos.map((item)=>{
     if(item.id == todo.id){
        return {...item, isDone: true}
     }
     else{
        return item;
     }
   })
   })
   console.log(todo);
}
    return(
        <div>
            <h4>Todo List</h4>
            <br />
            <input type="text" name="" id="" placeholder="add tasks to do" onChange={updateTodo} value={newTodo}/>
            <button onClick={handleAddTodo}> Add</button>
            <br /><br /><br />
            <hr />
            <h5>Lists to do..</h5>
            <ul>
                {
                    todos.map((todo)=>
                        (<li key={todo.id}>
                            {
                                editingId === todo.id ? (
                                <input value={editedTask}  onChange={(event) => setEditedTask(event.target.value)}  onKeyDown={handleSave}/>
                                 ) : (
                             <span className={todo.isDone ?"done" : ""}>{todo.task}</span>
                                 )
                            }
                                 &nbsp; &nbsp; 
                            
                            {/* <button  onClick={()=>handleTaskEdit(todo.id)} className='editbtn'>edit</button> */}
                            <button  onClick={()=>handleTaskEditing(todo)} className='editbtn'>edit</button>
                            <button  onClick={()=>handleTaskDeletion(todo.id)} className='delbtn'>X</button>
                            <button onClick={()=>handleMarkAsDone(todo)} className='mark'>Mark as Done</button>
                        </li>
                        ))
                }
            </ul>
            <button onClick={handleUppercase}>Uppercase All</button>

        </div>
    )
}