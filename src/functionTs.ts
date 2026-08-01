function makingChai(type: string, quantity: number) {
  console.log(
    `Your ${type} order is preparing and its quantity is : ${quantity}`,
  );
}

makingChai("Masala Chai", 2);

function getChaiPrice(): number {
  return 24;
}

function makeOrder(order: string) {
  if (!order) return null;
  return order;
}

function logChai(): void {
  console.log("chai logging");
}

// function orderChai(type?:string){

// }

function orderChai(type: string = "Masala Chai") {}
