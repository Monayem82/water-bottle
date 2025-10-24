import React from 'react';
import './Bottle.css';

const Bottle = ({bottle,handleAddToCard}) => {
    const {id, name, price_usd, image,material,in_stock,rating} = bottle;
    return (
        <div>
            <h2>Bottle Data.</h2>
            <div className='card'>
               <h3> id {id} </h3>
                <img src={image} alt="" />
                <h3>Name {name}</h3>
                <h3>Materials :{material}</h3>
                <h3>In Stock {in_stock}</h3>
                <h3>Rating : {rating}</h3>
                <h3>Price :${price_usd}</h3>
                <button onClick={()=>handleAddToCard(bottle)}>Buy now</button>
            </div>
        </div>
    );
};

export default Bottle;