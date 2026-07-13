// from question
const orders = [
  { customer: "Alice", amount: 120 },
  { customer: "Bob", amount: 50 },
  { customer: "Alice", amount: 80 },
  { customer: "John", amount: 40 },
  { customer: "Bob", amount: 70 },
];

// solution
function t_orders(orders)
{ 
    let result = {};

    for (let order of orders)
    {
 
        let name = order.customer; 
         let price = order.amount; 


    if (!result[name])
         {
            result[name] =
            {
            total: price, 
            orders: 1
             };
         } 
 
  else
         {
            result[name].total += price; 
            result[name].orders += 1;
            }
    }
    return result;
}

console.log(t_orders(orders));