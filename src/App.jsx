import { Header } from './assets/components/header'; 
import { Hero } from './assets/components/hero';
import { Projects } from './assets/components/projects';
import { Philosophy } from './assets/components/philosophy';
import { Services } from './assets/components/services';
import { Footer } from './assets/components/footer';
import { useRef,useEffect,useState } from 'react';
import './App.css'

function App() {

const [bgheader,setBgheader]=useState(false);   //pone bg al header

const scrollref=useRef(null);


useEffect(()=>{
        
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          //console.log("Elemento visible");
          setBgheader(true)
        }else{
          setBgheader(false)
        }
      },
      { threshold: 0.1 } 
    );

    if (scrollref.current) {
      observer.observe(scrollref.current);
      
    }
    

  return () => {
      observer.disconnect();
    };


},[])

  return (
    <>
      <Header bg={bgheader}></Header>
      

      <main > 
      
        <Hero></Hero>
        <article ref={scrollref}>
          <Projects></Projects>
          <Philosophy></Philosophy>
          <Services></Services>
          <Footer></Footer>
        </article>     
      </main>

      <footer>
       
      </footer>
    </>
  );
}
      


export default App
