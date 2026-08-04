// Core Structures: Classes & Interfaces
// Classes acts as an blueprint of creating an objects. You define properties, constructors and methods inside them.

class Product {
  id: number;
  name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  getProduct(): string {
    return `${this.name} (ID: ${this.id})`;
  }
}

const item = new Product(1, "Coffee Machine.");
console.log(item.getProduct());

// Interfaces
// An Interface acts as a strict contract that a class must implement,ensuring structural consistency

interface Loggable {
  logMessage(): void;
}

class User implements Loggable {
  logMessage(): void {
    console.log("User logged in");
  }
}

// The 4 Pillars of OOP

// 1. Encapsulation

// Encapsulation hides internal object states and retricts direct access by using Access Modifiers.

// public (Default): Accessible from anywhere.
// private: Accessible only within the defining class.
// protected: Accessible within the class and its subclasses.

class BankAccount {
  public holderName: string;
  private _balance: number;
  //#balance:number;

  constructor(holderName: string, balance: number) {
    this.holderName = holderName;
    this._balance = balance;
    //this.#balance=balance;
  }

  deposit(amount: number): void {
    if (amount > 0) {
      this._balance += amount;
      //this.#balance+=amount;
    } else {
      throw new Error(`The deposit amount is ${amount}`);
    }
  }

  getBalance(): number {
    return this._balance;
    //return this.#balance;
  }
}

// 2.Inheritance
// Inheritance allows a child class to reuse, extend, or modify the behavior of a parent class using the extends keyword.

class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }

  move(): void {
    console.log(`${this.name} is moving.`);
  }
}

// Dog inherits from Animal
class Dog extends Animal {
  bark(): void {
    console.log("Woof!");
  }
}

const myDog = new Dog("Buddy");
myDog.move(); // Inherited method
myDog.bark(); // Subclass method

// 3. Polymorphism

// Polymorphism allows multiple classes to respond to the same method call in their own specific way, typically through Method Overriding.

class Shape {
  render(): void {
    console.log("Rendering a shape.");
  }
}

class Circle extends Shape {
  // Overriding parent method
  override render(): void {
    console.log("Rendering a circle. ⚪");
  }
}

class Square extends Shape {
  // Overriding parent method
  override render(): void {
    console.log("Rendering a square. 🔲");
  }
}

const shapes: Shape[] = [new Circle(), new Square()];
shapes.forEach((shape) => shape.render());
// Outputs:
// "Rendering a circle. ⚪"
// "Rendering a square. 🔲"

// 4. Abstraction

// Abstraction hides complex logic behind simpler interfaces. In TypeScript, you achieve this using Abstract Classes,
//  which cannot be instantiated directly and may contain abstract methods that subclasses must implement.

abstract class PaymentProcessor {
  // Abstract method (no implementation)
  abstract processPayment(amount: number): void;

  // Concrete method (has implementation)
  printReceipt(amount: number): void {
    console.log(`Receipt printed for $${amount}`);
  }
}

class StripeProcessor extends PaymentProcessor {
  processPayment(amount: number): void {
    console.log(`Processing $${amount} via Stripe API...`);
  }
}

// Advanced TypeScript OOP Features
// Parameter Properties: Shortcut to declare and initialize properties straight from the constructor arguments.

class Person {
  // Automatically creates and assigns this.name
  constructor(public name: string) {}
}

// Readonly Modifier: Prevents properties from being modified after object initialization.

class Config {
  readonly apiKey: string = "123-ABC";
}
