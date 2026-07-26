// type Narrowing example

/*

Type Narrowing
-------------------------
Type narrowing is the process of refining a broader, less precise type (such as a union type like string | number) 
into a more specific type within a conditional block of code. TypeScript relies heavily on control flow analysis to automatically
 track runtime checks and understand the exact type of a variable at any given position.




*/

function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return `Making ${kind.toUpperCase()} Chai...`; // here string
  }
  return `Chai order : ${kind.toFixed(2)}`; // here number type.
}

function serveChai(msg?: string) {
  if (msg) {
    return `Serving ${msg}...`;
  }
  return `Serving default masala chai...`;
}

function orderChai(size: "small" | "medium" | "large" | number) {
  if (size === "small") {
    return `Small cutting chai.`;
  }
  if (size === "medium" || size === "large") {
    return `Making extra chai.`;
  }
  return `Chai order #${size}`;
}

class KulhadChai {
  serve() {
    return `Serving Kulhad Chai...`;
  }
}

class CuttingChai {
  serve() {
    return `Serving Cutting Chai...`;
  }
}

function serve(chai: KulhadChai | CuttingChai): string {
  if (chai instanceof KulhadChai) {
    return chai.serve();
  }
  return chai.serve();
}

// type guard
type ChaiOrder = {
  type: string;
  sugar: number;
};

function isChaiOrder(obj: any): obj is ChaiOrder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
}

function serveOrder(item: ChaiOrder | string) {
  if (isChaiOrder(item)) {
    return `Serving ${item.type} chai with ${item.sugar} sugar...`;
  }
  return `Serving custom chai: ${item}`;
}

type MasalaChai = {
  type: "masala";
  spiceLevel: number;
};

type GingerChai = {
  type: "ginger";
  amount: number;
};

type ElaichiChai = {
  type: "elaichi";
  aroma: number;
};

type Chai = MasalaChai | GingerChai | ElaichiChai;

function makeChai(order: Chai) {
  switch (order.type) {
    case "masala": {
      return `Making Masala Chai.`;
    }
    case "ginger": {
      return `Making Ginger Chai.`;
    }
    case "elaichi": {
      return `Making Elaichi Chai.`;
    }
  }
}


function isStringArray(arr: unknown): arr is string[] {
  return Array.isArray(arr) && arr.every((item) => typeof item === "string");
}
