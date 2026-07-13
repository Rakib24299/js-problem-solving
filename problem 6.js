// question
const input = [[1, 3], [2, 5], [8, 10], [9, 12], [15, 18]];


// solution 
function M_iv( intervals)
{
  let result=[intervals[0]]
  
  let length= intervals.length
  
  for(let i =1; i<length; i++)
    {
      let present=intervals[i]
       
      let r_length= result.length
      
      let Lstmarged= result[r_length -1];
      
      if(present[0] <= Lstmarged[1])
        {
          if( present[1] > Lstmarged[1])
            {
              Lstmarged[1]=present[1]
            }
        }
      else
        {
          result.push(present)
        }
    }
  return result
}

console.log(M_iv(input))