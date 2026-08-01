// forceful type assertion

/*
    A forceful type assertion (also known as a double assertion) in TypeScript is a technique used to override 
    the compiler when it blocks a standard type assertion because two types are completely unrelated
*/

let response: any = "45";

// this is called forceful type assertion
//
let numericLength: number = (response as string).length;

type Book = {
  name: string;
};

// suppose this data is the localstorage data.
let bookString = "{name:'Core Java'}";

let bookObject = JSON.parse(bookString) as Book;

// if i try to access the name property then i don't show the name property and can't access the proper data.
console.log(bookObject);

let value: any;
value = "Chai";
value = [1, 2, 3];
value = 2.5;

console.log(value.toUpperCase());

let newValue: unknown;
value = "Chai";
value = [1, 2, 3];
value = 2.5;

if (typeof newValue === "string") {
  console.log(newValue.toUpperCase());
}

type Role = "Admin" | "User" | "SuperAdmin";

function redirectBasedOnRole(role: Role): void {
  if (role === "Admin") {
    console.log("Redirecting to admin dashboard.");
    return;
  }
  if (role == "User") {
    console.log("Redirecting to user dashboard.");
    return;
  }
  role;
}

function neverReturn(): never {
  while (true) {}
}
