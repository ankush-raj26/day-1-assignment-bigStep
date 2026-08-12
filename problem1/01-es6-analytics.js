
// used ai to  generate hardcoded array 
import { orders } from "./sampledata";
// total size of the order array 
const orderSize = orders.length; 
// finding the number of orders which are delivered
 let numDeliveredOrder = 0;
orders.forEach((order)=>{
    if(order.status == "delivered"){
        numDeliveredOrder++; 
    }

})
// finding the number of orders which are still pending 
const pendingOrders  = orders.filter((order)=>{
    if(order.status == "pending")
        return true; 

    return false; 

})

const numPendingOrders = pendingOrders.length; 
// tells us the lenght of the cancelled orders

const numCancelledOrders = orders.reduce((acc , order )=>{
    return order.status == 'cancelled' ? acc + 1 : acc ; 
} , 0);


console.log("total number of orders are  :  " + orderSize);
console.log("total number of orders with status delivered are  : " + numDeliveredOrder);
console.log("total number of orders with status pending are :  "  + numPendingOrders);
console.log("total number of orders with status cancelled are  : "  + numCancelledOrders);









// finding the user which spended the most


// order of n2 time complexity . and order of 1 space complexity . 
// we can optimise the time compelxity by making trade off in the space complexity reducing to order of n from order of n2 and space complexity to order of n 
let topUserId;
let topSpending = 0; 
for(let  i =0; i<orders.length; i++){
    let totalItems = orders[i].items;
    const totalAmount = totalItems.reduce((acc , order)=>{
        return acc + (order.price * order.quantity);
    } , 0 )

    if(totalAmount > topSpending){
        topUserId = orders[i].id;
        topSpending = totalAmount;
    }



}

for(let i =0;  i < orders.length ; i ++ ){
    if(orders[i].id == topUserId){
        // also printing the id because in db there can be multiple person with the same name ; 
        console.log("user with the most spending is "  + orders[i].customer.name + " with id " +  orders[i].id);
        break;
    }
}



// finding the product which generated the  most revenue (took some help from ai to reach  the optimal solution was able to think brute and better approach by self and understood the optimal one from the ai and then implemented myslef)

const productRevenueMap = {}; 
const topProduct = {name : null , revenue : 0};

orders.forEach((order)=>{
    if(order.status != "delivered")
        return; 
    order.items.forEach((item)=>{
        const itemRevenue = item.price * item.quantity;
        productRevenueMap[item.name] = (productRevenueMap[item.name] || 0 ) + itemRevenue;
        if(productRevenueMap[item.name] > topProduct.revenue ){
            topProduct.name = item.name; 
            topProduct.revenue = productRevenueMap[item.name];

        }
    })
})
console.log("top product to contribute into revenue is "  + topProduct.name + " with a revenue of " + topProduct.revenue);

