import React from "react";
import pha1 from '../images/landingphrase1.png'
import pha2 from '../images/component2.png'
import pha3 from '../images/component3.png'
import view from '../images/view.jpg';

export function Philosophy(){
    return(
        <section id="philosophy" className="philosophy">
            <h2>Philosophy</h2>
            <article className="philosophy__body">
                <div className="philosophy__content">
                    <img className="philosophy__phra" src={pha1} alt="philosophi1" />
                    <img className="philosophy__phra"  src={pha2} alt="pha2" />
                    <img className="philosophy__phra"  src={pha3} alt="pha3" />
                </div>
                <div className="philosophy__window">
                    <img src={view} alt="view city" />
                </div>
            </article>
            
        </section>
    );
}