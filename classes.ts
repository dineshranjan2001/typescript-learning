/*
    class is the blueprints for creating an object.
    class encapsulates properties(data) ,methods(behavior)
    Supports inheritance, allowing one class to extend another and reuse functionality. 
    Provides access modifiers (public, private, protected) to control member accessibility and enforce encapsulation.

*/


class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    introduce(): string {
        return `Hii , my name is ${this.name} and i am ${this.age} years old.`;
    }
}

const person1 = new Person("Debu", 25);
console.log(person1.introduce());


class BankAccount {
  accountHolder: string;
  balance: number;

  constructor(accountHolder: string, initialBalance: number) {
    this.accountHolder = accountHolder;
    this.balance = initialBalance;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }

  getBalance(): string {
    return `The balance for ${this.accountHolder} is $${this.balance}`;
  }
}

const account = new BankAccount("John Doe", 500);
account.deposit(200);
console.log(account.getBalance());