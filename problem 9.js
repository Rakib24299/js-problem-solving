//solution 
function DeepClone(obj)
{
  if( obj == null || typeof obj!== "object")
    {
      return obj
    }
  let clone=  Array.isArray(obj) ? [] :{}
  
  for (let key in obj )
    {
       clone [key]= DeepClone(obj[key])
    }
  return clone
}

let person = {name :"RAKIB", address :{ city :"DHAKA"} }

let copy = DeepClone(person)
copy.address.city =" ullapara"

console.log (person.address.city)