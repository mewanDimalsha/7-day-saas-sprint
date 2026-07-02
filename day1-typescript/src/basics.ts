const sumTwo = (num1: number, num2: number): number => {
  return num1 + num2;
};
const number1 = 5;
const number2 = 10;
const result = sumTwo(number1, number2);
console.log(`The sum of ${number1} and ${number2} is ${result}.`);

type User = {
  id: number;
  name: string;
  email: string;
  age?: number;
  isActive: boolean;
};

const createUser = (user: User): string => {
  return `"Hello, ${user.name} (${user.email})"`;
};

const newUser: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  age: 30,
  isActive: true,
};

console.log(createUser(newUser));

const userArray: Array<User> = [
  {
    id: 2,
    name: "Bob",
    email: "bob@example.com",
    isActive: false,
  },
  {
    id: 3,
    name: "Charlie",
    email: "charlie@example.com",
    age: 25,
    isActive: true,
  },
];

const getUserById = (users: Array<User>, id: number): User => {
  const user = users.find((user) => user.id === id)!;
  console.log(`Found user: ${user} `);
  return user;
};

console.log(getUserById(userArray, 3));

type Status = "pending" | "approved" | "rejected";
let status: Status = "approved";
console.log(`Current status: ${status}`);

const getStatus = (status: Status): String => {
  if (status === "approved") return "yellow";
  else if (status === "pending") return "blue";
  else return "red";
};

const currentStatusColor = getStatus(status);
console.log(`Status color: ${currentStatusColor} `);

type response =
  | { success: true; data: string }
  | { success: false; error: string };

const fetchData = (url: string): response => {
  if (url === "valid-url") {
    return { success: true, data: "Fetched data successfully!" };
  } else {
    return { success: false, error: "Invalid URL provided." };
  }
};

const response1 = fetchData("valid-url");
if (response1.success) {
  console.log(`Data: ${response1.data}`);
} else {
  console.log(`Error: ${response1.error}`);
}

const response2 = fetchData("invalid-url");
if (response2.success) {
  console.log(`Data: ${response2.data}`);
} else {
  console.log(`Error: ${response2.error}`);
}

interface Product {
  id: number;
  name: string;
  price: number;
  category: "electronics" | "clothing" | "food";
  inStock: boolean;
}

type CartItem = Product & { quantity: number };

type Cart = { items: CartItem[]; total: number; userId: number };

const addToCart = (cart: Cart, product: Product, quantity: number): Cart => {
  const existingItemIndex = cart.items.findIndex(
    (item) => item.id === product.id
  );
  if (existingItemIndex >= 0) {
    cart.items[existingItemIndex].quantity += quantity;
  } else {
    cart.items.push({ ...product, quantity });
  }

  return cart;
};

const calculateTotal = (cart: Cart): number => {
  cart.total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  return cart.total;
};

const removeFromCart = (
  cart: Cart,
  productId: number,
  quantity: number
): Cart => {
  const itemIndex = cart.items.findIndex((item) => item.id === productId);
  if (itemIndex >= 0) {
    const item = cart.items[itemIndex];
    if (item.quantity > quantity) {
      item.quantity -= quantity;
      cart.total -= item.price * quantity;
    } else {
      cart.total -= item.price * item.quantity;
      cart.items.splice(itemIndex, 1);
    }
  }
  return cart;
};
const initialCart: Cart = { items: [], total: 0, userId: 1 };
const newProduct: Product = {
  id: 1,
  name: "Laptop",
  price: 1000,
  category: "electronics",
  inStock: true,
};
const updatedCart = addToCart(initialCart, newProduct, 2);
console.log(`Updated Cart: ${JSON.stringify(updatedCart)}`);
const finalTotal = calculateTotal(updatedCart);
console.log(`Final Total: ${finalTotal}`);
const cartAfterRemoval = removeFromCart(updatedCart, 1, 1);
console.log(`Cart after removal: ${JSON.stringify(cartAfterRemoval)}`);
