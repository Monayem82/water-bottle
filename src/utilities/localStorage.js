const getCardFromLocalStorage=()=>{
    const getStoreCard=localStorage.getItem('card');
    if(getStoreCard){
        const storeCardData=JSON.parse(getStoreCard);
        return storeCardData
    }
    return [];
}

const saveCardToLocalStorage=(card)=>{
    localStorage.setItem('card',JSON.stringify(card));
}

const addItemToLocalStorage=(id)=>{
    const addStoreCardData=getCardFromLocalStorage();
    addStoreCardData.push(id);

    // localStorage.setItem('card',JSON.stringify(addStoreCardData));
    saveCardToLocalStorage(addStoreCardData);
}

const removeItemFromLocalStorage=(id)=>{
    const storeCardData=getCardFromLocalStorage();
    const removingLocalStorageData=storeCardData.filter(storedId=>storedId!==id);
    saveCardToLocalStorage(removingLocalStorageData);
}

export {getCardFromLocalStorage,addItemToLocalStorage,saveCardToLocalStorage,removeItemFromLocalStorage};