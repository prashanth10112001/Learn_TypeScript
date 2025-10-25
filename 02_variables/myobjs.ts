const User = {
  name: "pasia",
  email: "pasia@dev.com",
  isActive: true,
};

function createuser({ name, isPaid }: { name: string; isPaid: boolean }) {}

let newUser = { name: "pasia", isPaid: false };
createuser(newUser);

function createCourse({ name, price }: { name: string; price: number }): {} {
  return { name: "reactjs", price: 399 };
}

// type User = {
//   name: string;
//   email: string;
//   isActive: boolean;
// };

// function createUser(user: User) {
//   return { name: "", email: "", isActive: true };
// }

// createUser({ name: "", email: "", isActive: true });

type User = {
  readonly _id: string;
  name: string;
  email: string;
  isActive: boolean;
  credCardDetails?: number;
};

let mysuer: User = {
  _id: "12345",
  name: "h",
  email: "h@h.com",
  isActive: false,
};

type cardNumber = {
  cardNumber: string;
};

type cardDate = {
  cardDate: string;
};

type cardDetails = cardNumber & cardDate & { cvv: number };

mysuer.email = "sf@gmail.com";

export {};
