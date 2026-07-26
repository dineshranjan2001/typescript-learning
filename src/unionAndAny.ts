// union
let subs:number| string = "1M";

// custom data type 
let apiRequestStatus:"pending"| "success" | "error" ="pending";

let airlineSeats: "aisle" | "window" | "middle" ="aisle";


let currentValue :string | undefined;
let array=["20","30","12","42"]
for(let a of array){
    if(a==="12"){
        currentValue=a;
    }
}

// error: Variable currentValue is used before being assigned.
// thats why we assigned the type string | undefined at the declaration time.

console.log(currentValue);