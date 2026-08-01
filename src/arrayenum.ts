const chaiFlavors: string[] = ["Masala Chai", "Adrak Chai"];
const chaiPrice: number[] = [21, 31, 41, 51];
const rating: Array<number> = [2.4, 4.5];

type Chai = {
  name: string;
  price: number;
};

const menu: Chai[] = [
  {
    name: "Masala Chai",
    price: 21,
  },
  {
    name: "Adrak Chai",
    price: 31,
  },
];

// it becomes a readonly properties.
const cities: readonly string[] = ["Delhi", "Pune", "Jaipur"];

// tuples
let chaiTuple: [string, number, boolean?];
chaiTuple = ["Masala Chai", 20];
chaiTuple = ["Masala Chai", 20, true];

// named tuple
// at the end tuple is an array and we can push and pop the elements into the tuples.
const chaiItems: [name: string, price: number] = ["Masala Chai", 200];

enum CupSize {
  SMALL,
  MEDIUM,
  LARGE,
}

const size = CupSize.SMALL;

enum Status {
  PENDING = 100,
  SERVED, // 101
  CANCELLED, // 102
}

enum ChaiType {
  MASALA = "Masala",
  ADRAK = "Adrak",
}

function makeChai(type:ChaiType){
    console.log("Chai Type ",type);
}


makeChai(ChaiType.ADRAK)