import React,{useEffect, useState} from 'react'
import'./Index.css';
const url= " https://www.course-api.com/react-tours-project"


export default function Tours(){
    const [tours,setTours]=useState([]);
const [popLos,setPopLos]=useState(false);
    async function fetchTours(){
    const res=await fetch(url);
    const data= await res.json();
        console.log(data);
        setTours(data);
    } 
    useEffect(()=>{
    fetchTours();
    },[]);
  return (
    <div>
      <h1 className='text-center text-green-600 text-6xl font-semibold'>Tours</h1>
    <main className='flex flex-wrap gap-2 justify-between mx-4'>
    {tours.map((meritours)=>{
        return (
            <section class="text-gray-600 body-font" key={meritours.id}>
  <div class="">
    <div class="flex flex-wrap -m-4">
      <div class="p-4 w-64">
        <div class="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
          <img class="lg:h-48 md:h-36 w-full object-cover object-center" src={meritours.image} alt="blog"/>
          <div class="p-6">
            <h2 class="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">{meritours.id}</h2>
            <h1 class="title-font text-lg font-medium text-gray-900 mb-3">{meritours.name}</h1>
            <p class="leading-relaxed mb-3">{popLos?meritours.info:meritours.info.substring(0,150)}</p>
            <div class="flex items-center flex-wrap ">
              <a class="text-indigo-500 inline-flex items-center md:mb-2 lg:mb-0">Learn More
                <svg class="w-4 h-4 ml-2" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="M12 5l7 7-7 7"></path>
                </svg>
              </a>
              <span class="text-gray-400 mr-3 inline-flex items-center lg:ml-auto md:ml-0 ml-auto leading-none text-sm pr-3 py-1 border-r-2 border-gray-200">
                <svg class="w-4 h-4 mr-1" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>1.2K
              </span>
              <span class="text-gray-400 inline-flex items-center leading-none text-sm">
                <svg class="w-4 h-4 mr-1" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                </svg>6
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
        );
    })}
</main>
    </div>
  );
}