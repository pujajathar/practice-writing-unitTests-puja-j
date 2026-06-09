
// 1. addItem(cart, item, quantity): Adds an item to the cart.
// 2. removeItem(cart, item): Removes an item from the cart.
// 3. getTotalItems(cart): Returns the total number of items in the cart.

function addItem(cart, item, quantity){
    if(quantity < 0) {
        return "Can not add item with negative quantity."
    }
    if(quantity === 0){
        return "Can not add item with the quantity of 0."
    }
 cart.push({item, quantity});
 return cart;
}
 


// function removeItem(cart, item) 

function removeItem(cart, item) {
  //removes last item
   if(!item) {
        cart.pop();
        return cart;
       }
       //removes specified item
    for(let i = 0; i < cart.length; i++) {
        if(cart[i].item === item){
            cart.splice(i, 1);
            return cart;
        }
    }   
      //Error message when item not found
       return "Can not remove the item which is not available in the cart."
}
   

     


function getTotalItems(cart) {
    
if(cart.length === 0) 
    {
        return "Can not calculate total if array is empty."
    }
     let totalItems = 0; 
      
 for(let i = 0; i < cart.length; i++) {

        totalItems += cart[i].quantity;
        
     } return totalItems;
   
};



module.exports = {addItem, removeItem, getTotalItems};