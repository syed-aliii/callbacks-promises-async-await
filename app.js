// console.log("one");
// console.log("two");

// setTimeout(()=>{
//     console.log("hello");
    
// },4000)

// console.log("three");
// console.log("four");


//     function getData(dataid, getNextdata){
//      return new Promise((resolve,reject)=>{
//    setTimeout(()=>{
// console.log("data", dataid);
// resolve("succes");
//      if(getNextdata){
// getNextdata();
//      }
//         },2000);
//      })
//     }   ;

    // getData(1,()=>{
    //     getData(2,()=>{
    //         getData(3);
    //     })
    // })

//     const getpromise = ()=>{
//         return new Promise((resolve, reject)=>{
// console.log("i am a promise");
//   resolve("succes")

//         });
//     };

//     let promise = getpromise();
//     promise.then((res)=>{
// console.log("promise fullfiled", res);

//     });


function asyncfunc(){
    return new Promise((resolve,reject)=>{
setTimeout(()=>{
console.log("some data")
resolve("succes")
},)

});
}