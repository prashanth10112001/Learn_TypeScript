let score: number | string = 33;

score = 44;

score = "23";

type User = {
  name: string;
  id: number;
};

type Admin = {
  username: string;
  id: number;
};

let hitesh: User | Admin = { name: "pasia", id: 123 };

hitesh = { username: "ps", id: 334 };

// function getDbId(id: number | string) {
//   // make api calls
//   console.log(`DB id is : ${id}`);
// }

getDbId(3);
getDbId("3");

function getDbId(id: number | string) {
  //   id.toLowerCase(); // error
  if (typeof id === "string") {
    id.toLowerCase();
  }
}

// array

const data: number[] = [1, 2, 3];
const data2: string[] = ["1", "2", "3"];
const data3: string[] | number[] = ["1", "2", "3"];
const data4: (string | number)[] = ["1", "2", "3", 1];

let pi: 3.14 = 3.14;

let seatAllotment: "aisle" | "middle" | "window";

seatAllotment = "aisle";
// seatAllotment = "front"; //error
