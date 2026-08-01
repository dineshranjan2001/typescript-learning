interface TeaRecipe {
  water: number;
  milk: number;
}

// class MasalaChai implements TeaRecipe {
//   water = 100;
//   milk = 50;
// }

interface CupSize {
  size: "small" | "large";
}

// class Chai implements CupSize {
//   size: "small" | "large" = "large";
// }

// type Response = { ok: true } | { ok: false };

/*

    A class can only implement an object type or intersection of object types with statically known members.

*/
// class MyRes implements Response{
//     ok: boolean=true;
// }

interface Response {
  ok: true | false;
}

class MyRes implements Response {
  ok: boolean = true;
}

//

type TeaType = "masala" | "ginger" | "lemon";

function orderChai(t: TeaType) {
  console.log(t);
}

type BaseChai = { teaLeaves: number };
type ExtraIngrediants = { masala: number };

type MasalaChai = BaseChai & ExtraIngrediants;

const cup: MasalaChai = {
  teaLeaves: 2,
  masala: 1,
};

type User = {
  username: string;
  bio?: string;
};

const u1: User = { username: "dinesh" };
const u2: User = { username: "dinesh", bio: "dineshranjanbiswal70@gmail.com" };

type Config = {
  readonly appName: string;
  version: number;
};

const config: Config = {
  appName: "MasterJi",
  version: 1,
};


// this is going to throw the error because the appName is a readonly Property.
//config.appName="Dinesh"



type Chai={
    name:string,
    price:number,
    isHot:boolean
}


/**
 * Make all properties in T optional
 * 
 * T represents a generic type parameter
 */
const updateChai=(update:Partial<Chai>)=>{
    console.log("updating chai with",update);
}

updateChai({price:30});
updateChai({isHot:false,name:"Chaiii"});
updateChai({});


type ChaiOrder={
    name?:string,
    quantity?:number
}

const placeOrder=(order:Required<ChaiOrder>)=>{
    console.log("order ",order);
}

placeOrder({
    name:"Masala Chai",
    quantity:2
});