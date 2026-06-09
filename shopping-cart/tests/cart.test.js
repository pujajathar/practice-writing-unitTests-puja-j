const { addItem, removeItem, getTotalItems } = require('../cart');

  //====================================//
 //=====Test cases for addItem()=======//
 //====================================//

//Positive: Add a new item with a valid name and quantity.
 
let cart = [];
describe("addItem", () => {

    const cart = [];
    test("Positive test case: should return details of the cart", () => {

      expect(addItem(cart, "apple", 3)).toEqual([ { item: "apple", quantity: 3 }
        ]);

    });

});

//Negative: Add an item with a negative quantity
describe("addItem", () => {

    test("Negative test case: should return the error message:", () => {

        expect(addItem(cart, "banana", -3)).toBe("Can not add item with negative quantity.");

    });

})

// Edge Case: Add an item with a quantity of 0.
describe("addItem", () => {

    test("Edge test case: should return the error message:", () => {

        expect(addItem(cart, "banana", 0)).toBe("Can not add item with the quantity of 0.");

    });

})

  //====================================//
 //=====Test cases for removeItem()=======//
 //====================================//

//Positive: Remove an existing item from the cart.
describe("removeItem", () => {
      
    test("Positive test case: should return the array without 'banana':", () => {
let cart = [{item: "laptop", quantity: 1},
             {item: "kiwi", quantity: 5},             
             { item: "pen", quantity: 3},
        ];
        expect(removeItem(cart, "laptop")).toEqual([{item: "kiwi", quantity: 5},             
             { item: "pen", quantity: 3},]);

    });

});

//Negative: Attempt to remove an item not in the cart
describe("removeItem", () => {
      
    test("Negative test case: should display error message:", () => {
let cart = [{item: "laptop", quantity: 1},
             {item: "kiwi", quantity: 5},             
            
        ];
        expect(removeItem(cart, "pencil")).toBe("Can not remove the item which is not available in the cart.");

    });

//Edge Case: Remove the last item from the cart

  test("Edge test case: should display modified array:", () => {
let cart = [{item: "laptop", quantity: 1},
             {item: "kiwi", quantity: 5},             
            
        ];
        expect(removeItem(cart)).toEqual([{item: "laptop", quantity: 1}]);

    });

});

 //====================================//
 //=====Test cases for getTotalItems()=======//
 //====================================//

 //Positive: Calculate the total number of items correctly.
describe("getTotalItems", () => {
      
    test("Positive test case: should return the total number of items:", () => {
let cart = [{item: "laptop", quantity: 1},
             {item: "kiwi", quantity: 5},             
             { item: "pen", quantity: 3},
        ];
        expect(getTotalItems(cart)).toEqual(9);

    });
       
    //Negative: Handle an empty cart.

       test("Negative test case: Should return the Error message:", () => {
            let cart = [];
        expect(getTotalItems(cart)).toBe("Can not calculate total if array is empty.");

    });

    //Edge Case: Calculate with large quantities
     test("Edge test case: Should return the total of large quantities:", () => {
            let cart = [{item: "laptop", quantity: 5000},
             {item: "kiwi", quantity: 3000},             
             { item: "pen", quantity: 5000},
        ];
        expect(getTotalItems(cart)).toEqual(13000);

    });

});
