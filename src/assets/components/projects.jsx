import React from "react";
import { useState} from "react";
import i1 from '../images/housesea.webp';
import i2 from '../images/house2.jpg';
import i3 from '../images/house3.jpg';
import { Legend } from "./legend";

export function Projects(){

const [projectnumber,setProjectnumber]=useState(0);     //controla el # del proyecto


const handlechangeproject=(e)=>{
    //console.log(e.target)
    e.stopPropagation();
   if(e.target.dataset.action === 'ltor'){
   // console.log('flecha ltor')
   while(projectnumber <= 1){
        setProjectnumber(prev=>prev+1);
        //console.log(numberref.current)
        return;
   }
    
   }

   if(e.target.dataset.action === 'rtol'){
   
    while(projectnumber > 0){
        setProjectnumber(prev=>prev-1);
        //console.log(typeof numberref.current)
        return;
    }
    
    
   }
}

    return(
        <section className="projects" id="projects" >
            <h2>Projects</h2>
            <article className="projects__carrusel">
                <div className="projects__divcard">
                    <img data-id="0" src={i1} alt="house1" className={`project__card ${projectnumber === 0?'project__card0--focus':''}`} />
                    
                </div>
                <div className="projects__divcard">
                    <img data-id="1" src={i2} alt="house2" className={`project__card ${projectnumber == 1?'project__card1--focus':''}`} />
                    
                </div>
                <div className="projects__divcard">
                    <img data-id="2" src={i3} alt="house3" className={`project__card ${projectnumber == 2?'project__card2--focus':''}`} />
                    
                </div>
                
            </article>
            <div className="project__btn">
                <button data-action='rtol' onClick={handlechangeproject}>
                    <svg data-action='rtol'  onClick={handlechangeproject} xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                    <path data-action='rtol'  onClick={handlechangeproject}  d="m480-320 56-56-64-64h168v-80H472l64-64-56-56-160 160 160 160Zm0 240q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
                </button>
                <button data-action='ltor' onClick={handlechangeproject}>
                    <svg data-action='ltor'  onClick={handlechangeproject} xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                    <path data-action='ltor'  onClick={handlechangeproject}  d="m480-320 160-160-160-160-56 56 64 64H320v80h168l-64 64 56 56Zm0 240q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
                </button>
            </div>
            <Legend data={projectnumber}></Legend>
        </section>
    );
}