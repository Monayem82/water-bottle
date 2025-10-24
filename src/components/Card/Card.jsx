import React from 'react';

const Card = ({cardItem,handleRemoveFormCard}) => {
    // console.log(cardItem);
    return (
        <div>
            <h3>Bottle name: {cardItem.name}</h3>
            <p>In Stock: {cardItem.in_stock ? 'Available' : 'Not available'}</p>
            <img src={cardItem.image} alt="" />
            <button onClick={()=>handleRemoveFormCard(cardItem)}>Remove</button>
        </div>
    );
};

export default Card;