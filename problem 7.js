// solution 
class EventEmitter{
  constructor()
  {
    this.events={}
  }
  on (event, callback)
  {
    if ( !this.events[event])
      {
        this.events[event]=[]
      }
    this.events[ event].push( callback);
  }
  emit (event ,data)
  {
    if( !this.events[event])
      
      return ;
     
      for (let callback of this.events[event])
      {
        callback(data)
      }
    
  }
}

const emitter = new EventEmitter();

emitter.on("login", (user) => {

    console.log("Welcome", user);

});

emitter.emit("login", "Rakib");

emitter.off("login", (user) => {

    console.log("Welcome", user);

});

emitter.emit("login", "Rakib");


