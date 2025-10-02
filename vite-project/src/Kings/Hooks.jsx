// import'./Index.css';
import React,{useEffect,useState} from 'react'
export default function Hooks(){
    const[value,setValue]=useState(0);
    const[size,setSize]=useState(window.innerWidth);
    useEffect(()=>{
        // document.title =`New Title ${value}`;
        // console.log("How are you?");
        window.addEventListener("resize", ()=> {
            setSize(window.innerWidth);
            console.log("resizing window");
        });
    },[size] );
    console.log("Hello Shehroz");
  return(
    <div>
      <h1 className=" text-5xl text-center text-amber-300">Hello</h1>
<p className='text-rose-500 text-3xl text-center '>How are you mr</p>
<h2 className='text-center font-bold text-3xl'>{size}</h2>
<button className='center cursor-pointer 'onClick={()=>setValue(value+1)}>Click</button>
    </div>
  );
}