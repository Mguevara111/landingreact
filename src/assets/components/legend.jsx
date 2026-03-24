import React from "react";

const legends={
    0:{
        title:'Infinite Horizon: Cliff Architecture',
        paraph:'A defiance of gravity on the edge of the ocean. This residence is organized on terraced levels that guarantee panoramic views from every room. The horizontal lines of the terraces seem to float above the sea, creating an immersive experience where the boundary between architecture and sky completely disappears.'
    },
    2:{
        title:'Eco-Refuge: Harmony in Wood and Steel',
        paraph:'Designed to blend seamlessly with the forest canopy, this home utilizes a hybrid structure that allows for expansive spans and expansive windows. The use of local woods and volcanic stone minimizes the visual footprint, creating a warm sanctuary that breathes in harmony with the surrounding forest.'
    },
    1:{
        title:'Prisms of Light: Minimalist Residence',
        paraph:'An exploration of form and void. This project redefines suburban living through clean, white volumes that intertwine to create transitional spaces between interior and exterior. The swimming pool acts as a natural mirror, doubling the scale of the structure and adding visual freshness to the monolithic building.'
    },
}

export function Legend({data}){
//const [text,setText]=useState()
    return(
        <section className="legend">
            <h2>{legends[data].title}</h2>
            <p>{legends[data].paraph}</p>
        </section>
    );
}