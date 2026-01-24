// import React, { useState } from "react";
// let arr = [1,2,3,4,5]
// const Table = ()=>{

//   const [id, setId] = useState([])
//   function itemStored(item){
   
//     if(!id.includes(item)){
//     setId([...id, item])
//      console.log("sldnv;as")
//     }
//   }
//   function handlefun(){
//   console.log(id)
//   }

//   return(<div>
//     {console.log("slnvolvs")}
//     {arr.map((item,index)=>{
//       return(<div key={index}>
//         <input type="text"
//         onChange={()=> itemStored(index+1)} 
//         placeholder="Enter your input"/>
//       </div>)
//     })}
    
//     <button onClick={handlefun}>Click</button>

//   </div>)
// }

// export default Table


import React, { useState } from "react";

const initialData = [
  { id: 1, value: "Row 1" },
  { id: 2, value: "Row 2" },
  { id: 3, value: "Row 3" },
];

const EditableTable = () => {
  const [rows, setRows] = useState(initialData);

  const handleChange = (index, newValue) => {
    const updated = [...rows];
    updated[index].value = newValue;
    setRows(updated);
  };

  const handleSubmit = () => {
    console.log(rows); // Cypress expects this
  };

  return (
    <div>
      <table border="1">
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id}>
              <td>
                <input
                  type="text"
                  value={row.value}
                  onChange={(e) => handleChange(index, e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default EditableTable;
