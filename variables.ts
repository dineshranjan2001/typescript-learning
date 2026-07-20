
// Declare Type and Value in a Single Statement
let name:string ="Dinesh";
const age:number =25;
console.log("name and age ",name,age);

// Declare Type Without Value
let city:string;
console.log('City ',city);

// Declare Value Without Type
let country="India";
console.log(country); // undefined


let userName:string;
let userAge:number;

function greetUser(name:string,age:number):string{
    return`Hello, ${name.charAt(0).toUpperCase()+name.substring(1)}! You are ${age} years old.`;
}

const greet=greetUser("dinesh",25);
console.log(greet);


class EmployeeDetails{
    employeeName:string;
    getEmployeeDetails():void{
        this.employeeName="Dinesh Ranjan Biswal";
        console.log("employee name ",this.employeeName);
    }
}

let employee=new EmployeeDetails();
employee.getEmployeeDetails();


class BookDetails{
    private bookName:string;
    private bookPrice:number;
    private bookAuther:string;
    constructor(name:string,price:number,auther:string){
        this.bookName=name;
        this.bookPrice=price;
        this.bookAuther=auther;
    }

    getBookDetails():string{
        return `Book name is ${this.bookName} and its price is ${this.bookPrice.toFixed(2)} and it's auther name is ${this.bookAuther}`;
    }
}

const book=new BookDetails("Music",370.00,"Arijit Singh");
console.log(book.getBookDetails());