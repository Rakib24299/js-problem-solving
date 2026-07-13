function abc(xx)
{
  let stack=[]
  let pairs= {  ")": "(","]": "[","}": "{",">": "<"}
  for (let b of xx )
    {
      if(b =="(" || b == "[" || b == "{" || b =="<")
         {
           stack.push(b)
         }
         else if(pairs[b])
           {
             let top = stack.pop()
             
             if(top!==pairs[b] )
               {
                 return false  ;
               }
           }
           
    }
  return stack.length==0
}
console.log(abc("{[()]}"))
console.log(abc("{[()} ] "))
