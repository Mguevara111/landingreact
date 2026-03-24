import React from "react";
import residential from '../images/Residential_Design.webp';
import landscaping from '../images/Landscaping.webp';
import remodeling from '../images/Remodeling.webp';

export function Services(){
    return(
        <section className="services" id="services">
            <h2>Services</h2>
            <article className="services__content">
                <div className="services__container">
                    <img src={residential} alt="card1" />
                    <p><b>Residential Design:</b> "Spaces that breathe. We design homes that balance natural light and energy efficiency, creating havens that evolve with their inhabitants."</p>
                </div>
                <div className="services__container cont__inv">
                    <img className="services__inv" src={landscaping} alt="card2" />
                    <p><b>Landscaping:</b> "Dialogue with the environment. We design low water impact exteriors that integrate local flora, blurring the line between architecture and nature."</p>
                </div>
                <div className="services__container">
                    <img src={remodeling} alt="card3" />
                    <p><b>Remodeling:</b> "Conscious evolution. We transform existing structures under circular economy principles, optimizing functionality without losing the original essence."</p>
                </div>
            </article>
        </section>
    );
}