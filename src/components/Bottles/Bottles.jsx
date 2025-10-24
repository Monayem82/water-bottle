import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css';
import { addItemToLocalStorage, getCardFromLocalStorage, removeItemFromLocalStorage } from '../../utilities/localStorage';
import Card from '../Card/Card';

const Bottles = ({BottlesPromise}) => {
    const [card,setCard]=useState([]);

    const bottlesData=use(BottlesPromise);
    // console.log(bottlesData);

    useEffect(()=>{
            const getBottleIds=getCardFromLocalStorage();
            // console.log('local storage data loaded',getBottleIds);
            // console.log(bottlesData);
            const savedCardFromLocal=[]
            for(const id of getBottleIds){
                // console.log('bottle id from local storage',id);
                const bottleFound=bottlesData.find(bottle=>bottle.id===id);
                if (bottleFound){
                    savedCardFromLocal.push(bottleFound);
                    // console.log('bottle found',bottleFound);
                }
                
            }
            // console.log('saved card from local storage',savedCardFromLocal);
            setCard(savedCardFromLocal);
            
        },[bottlesData]);

    const handleAddToCard=(bottle)=>{
        console.log("added to card",bottle);
        const newCard=[...card,bottle];
        // console.log(newCard);
        setCard(newCard);

        addItemToLocalStorage(bottle.id)
        
    }

    const handleRemoveFormCard=(cardItem)=>{
        console.log("remove from card",cardItem);
        const remainingCard=card.filter(bottle=>bottle.id!==cardItem.id);
        setCard(remainingCard);

        // remove from local storage
        removeItemFromLocalStorage(cardItem.id)
    }



    return (
        <div>
            <h1>Bottle {bottlesData.length}</h1>
            <h2>Card added {card.length}</h2>
            {
                card.map((item,index)=><li key={index}>{item.name}</li>)
            }
            <div>
                <h2>Card Component .</h2>
                <div className='selected-card'>
                    {
                    card.map((cardItem,index)=><Card key={index} cardItem={cardItem} 
                                                handleRemoveFormCard={handleRemoveFormCard}></Card>)
                    }
                </div>
            </div>
            <div>
                <ol>
                    {/* {
                card.map((item,index)=><li key={index}>{item}</li>)
                    } */}
                </ol>
            </div>
            <div className='bottle-container'>
                {
                                
                bottlesData.map(bottle=><Bottle key={bottle.id}
                    bottle={bottle}
                    handleAddToCard={handleAddToCard}
                    ></Bottle>)
            
                }

            </div>
        </div>
    );
};

export default Bottles;