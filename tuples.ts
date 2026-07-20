let arrTuple:[number,string,number,string]=[501,"welcome",502,"Bye"];
console.log(arrTuple);

let arrTuple1:[number,string,string,number]=[] as [number, string, string, number];
arrTuple1[0]=111;
arrTuple1[1]='Debu';
arrTuple1[2]='Dinesh';
arrTuple1[3]=2222;
console.log(arrTuple1);

// push operation
arrTuple1.push(3333,"Dj");
console.log(arrTuple1);

// pop operation
arrTuple1.pop()
console.log(arrTuple1);

// clear the tuple
arrTuple1=[] as [number, string, string, number];
console.log(arrTuple1);

// destructing the tuple
let empTuple:[number,string,number]=[1,"Dinesh",18.90,2,"Debu",21.89];
let[name,salary]=empTuple;
console.log(name,salary);


let empTuple1: [string, number, string] = ["GeeksforGeeks", 101, "Abhishek"];

function display(tuple_values: any[]) {
  for (let i = 0; i < tuple_values.length; i++) {
    console.log(tuple_values[i]);
  }
}

display(empTuple1);