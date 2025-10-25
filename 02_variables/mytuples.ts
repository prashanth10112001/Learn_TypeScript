// const user: (string | number)[] = [1, "hc"];

let tUser: [string, number, boolean];

tUser = ["hc", 122, true];
// tUser = [true, 1, "hc"]; // error

let rgb: [number, number, number] = [255, 132, 234];

type User = [number, string];
const newUser: User = [112, "ex.com"];

newUser[1] = "hc.com";

// newUser.push(true);

export {};
