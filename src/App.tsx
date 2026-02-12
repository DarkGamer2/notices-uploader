

import "./App.css";
import { useRef } from "react";
import axios from "axios";
import { useState } from "react";
function App() {

const ref=useRef<HTMLInputElement>(null);
 
const [file,setFile]=useState<File|null>(null);
const [err,setErr]=useState<string>("");
const handleClick=(e:React.MouseEvent<HTMLButtonElement>)=>{
  e.preventDefault();
  ref.current?.click();
}

const handleFileChange=async(e:React.ChangeEvent<HTMLInputElement>)=>{
  const file=e.target.files?.[0];
  if(!file) return;

  await axios.post("http://localhost:3000/api/data",{
    file
  },{
    headers: {
      "Content-Type": "multipart/form-data"
    }
    
  }).catch(err=>setErr(err.message));
}


return (
  <main className="container">
    <h1 className="text-center mt-3.5">Notices Uploader</h1>
   <div className="text-center">
    
     <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded ml-4" onClick={handleClick}>Upload File</button>
     <input type="file" ref={ref} className="hidden" onChange={handleFileChange} />
   </div>
     <span className="text-red-500 ml-4 text-center">{err}</span>
   
  </main>
);
}

export default App;
