// Question 
const numbers =[1,2,3]




// solution 

Array.prototype.mymap=function (callback)
{
  let result =[];
  

  
  for( let i = 0 ; i< this.length ; i++)
    {
      let N_value = callback(this [i] )
      result.push(N_value)
    }
  return result 
 }
// const numbers =[1,2,3]
const ans = numbers.mymap((x)=>x*2);

console.log(ans)