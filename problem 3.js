// from question
const numbers = [1, 2, 3, 5, 6, 9, 10, 15];


//sloution

let missing = []

let frist =numbers[0]
let last= numbers[numbers.length - 1]

for(let  x= frist ; x <= last ; x++ )
  {
     
    
    if(!numbers.includes(x))
       {
       missing.push(x)
       }
 }

console.log(missing)

