// question 
const obj = {
  name: "Joy",
  address: {
    city: "Dhaka",
    country: {
      code: "BD",
      name: "Bangladesh",
    },
  },
  age: 25,
};



// solution
function F( obj , pr = "" ,result ={})
{
  
  for ( let key in obj)
    {
      let N_key = pr ? pr+"-"+ key : key ;
      
      if( typeof obj[key]== "object" && obj[key] !== null)
        {
          let tempF= F(obj[key],N_key,result)
          
        }
      else
        {
          result[N_key]=obj[key]
        }
    }
  return result 
}
console.log(F(obj))