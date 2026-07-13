// from  question
//   [ javascript,aabbccd  ]



// solution 
function abc(xyz)
{
  let mycount ={};
  
  for( let A of xyz ){ 
   
    if( mycount[A] )
      {
        mycount[A]++
      }
  else
    {
      mycount[A]=1
    }
  }
for(  let A of xyz )
  {
    if(mycount[A] == 1)
      {
        return A ;
      }
  }

return null ;
       }

console.log(abc("javascript"));
console.log(abc("aabbccd"));
console.log(abc("aabbcc"));