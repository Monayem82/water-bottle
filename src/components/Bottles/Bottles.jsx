import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css';
import { addItemToLocalStorage, getCardFromLocalStorage } from '../../utilities/localStorage';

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
                const bottleFound=bottlesData.find(bottle=>bottle.id===id)
                console.log('bottle found',bottleFound);
                if (bottleFound){
                    savedCardFromLocal.push(bottleFound);
                    // console.log('bottle found',bottleFound);
                }
                
            }
            console.log('saved card from local storage',savedCardFromLocal);
            
        },[bottlesData])

    const handleAddToCard=(bottle)=>{
        // console.log("added to card",bottle);
        const newCard=[...card,bottle.name];
        console.log(newCard);
        setCard(newCard);

        addItemToLocalStorage(bottle.id)
        
    }



    return (
        <div>
            <h1>Bottle {bottlesData.length}</h1>
            <h2>Card added {card.length}</h2>
            <div>
                <ol>
                    {
                card.map((item,index)=><li key={index}>{item}</li>)
                    }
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