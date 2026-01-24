import React, { useState } from "react";
let arr = [1,2,3,4,5,6]
const Table = ()=>{

  const [id, setId] = useState([])
  function itemStored(item){
   
    if(!id.includes(item)){
    setId([...id, item])
     console.log("sldnv;as")
    }
  }
  function handlefun(){
  console.log(id)
  }

  return(<div>
    <table border="1">
    <tbody>
    {arr.map((item,index)=>{
      return(<tr key={index}>
        <td>
        <input type="text"
        onChange={()=> itemStored(index+1)} 
        placeholder="Enter your input"/>
        <input type="text" placeholder="enter your name"/>
        </td>
      </tr>)
    })}
    </tbody>
    </table>
    
    <button onClick={handlefun}>Click</button>

  </div>)
}

export default Table

