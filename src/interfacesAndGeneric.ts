interface Chai {
  flavor: string;
  price: number;
}

const masala: Chai = {
  flavor: "Masala Chai",
  price: 30,
};

interface Shop {
  readonly shopType: string;
  name: string;
}

const shop: Shop = {
  shopType: "Tea Shop",
  name: "Debu Chai Dokan",
};

interface DiscountCalculator {
  (amount: number): number;
}

const apply60: DiscountCalculator = (p) => p * 0.6;

// index signature in interface

interface ProductRating {
  [name: string]: number;
}

const ratings: ProductRating = {
  product1: 2.5,
  product2: 3.5,
};
