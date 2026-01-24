import React, { useState } from "react";
let arr = [1,2,3,4,5]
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
    {console.log("slnvolvs")}
    {arr.map((item,index)=>{
      return(<div key={index}>
        <input type="text"
        onChange={()=> itemStored(index+1)} 
        placeholder="Enter your input"/>
      </div>)
    })}
    
    <button onClick={handlefun}>Click</button>

  </div>)
}

export default Table