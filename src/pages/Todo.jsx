import React from 'react'
import { useState } from 'react';
import './todo.css'




function Todo() {
    const [inputText, setInputText] = useState('')
    const [allData, setAllData] = useState([])
    const [inputEditData, setInputEditData]=useState("")
    const [EditIndex, setEditIndex]=useState(null)
    
    function handleAddition() {
        if (inputText === "") {
            alert("note cant be empty")
            return;
        }
        let newTodo = {id: Date.now(), text: inputText}
        // console.log(Date.now())
        setAllData([...allData, newTodo])
        setInputText('')
    }
    const handleDelete =(id)=>{
        console.log(id);

        let newNotes= allData.filter((obj)=> obj.id !== id)
        setAllData(newNotes)
        
    }
    let handleEdit=(ind)=>{
        
         let val=allData[ind]
        setInputEditData(val.text);
        setEditIndex(ind)
    }
    function editedData(){
  
    }
  return (
    <div className='main-class'>
        <div className='sub-main'>
            <div className='header'>
            <h1>Todo Page</h1>
            </div>
            <div className='buttontag'>
                
                <input  className='btns' type="text" value={inputText} placeholder='add a new task...' onChange={(e) => setInputText(e.target.value)} />
                
                
                <button className='btnadd' onClick={handleAddition}>add</button>
                <button className='btndlt'>dlt</button>
                <button className='btnedt' onClick={() => editedData()}>save</button>
                <br />
                <input type="text" className='btns' value={inputEditData} onChange={(e)=> setInputEditData(e.target.value)}/>


                
                
            </div>

            {
                allData.map((obj)=>{
                    return(
                        <div className='mapmain'>
                            <div className='second'>
                                <h3 className='dropdownlist'>
                                    {obj.text}
                             </h3> 
                             </div>  
                            <div className='btndrop'>
                                <button className='btndrp' onClick={()=>handleDelete(obj.id)}> dlt </button>
                                <button className='btnedt' onClick={()=>handleEdit()}>edit</button>

                            

                            </div>
                        </div>
                    )

                })
                
            }
             
        </div>

    </div>
  )
}

export default Todo