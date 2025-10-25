// class User {
//   public email: string;
//   private name: string;
//   readonly city: string = "Jaipur";
//   constructor(email: string, name: string) {
//     this.email = email;
//     this.name = name;
//   }
// }

// const hitesh = new User("h@h.com", "hitesh");

/*  ----- Example -1 ----- */

// class User {
//   //   private _courseCount = 1;
//   protected _courseCount = 1;
//   readonly city: string = "Jaipur";
//   constructor(
//     public email: string,
//     public name: string // private userId: string
//   ) {}

//   private deleteToken() {
//     console.log("Token Deleted");
//   }

//   get getAppleEmail(): string {
//     return `apple${this.email}`;
//   }

//   get courseCount(): number {
//     return this._courseCount;
//   }

//   set courseCount(courseNum) {
//     if (courseNum <= 1) {
//       throw new Error("Course coint should be more than 1");
//     }
//     this._courseCount = courseNum;
//   }
// }

// class SubUser extends User {
//   // camt acquire private properties or methods but protect can for inheritance
//   isFamily: boolean = true;
//   changeCourseCount() {
//     this._courseCount = 5;
//   }
// }

// const hitesh = new User("h@h.com", "hitesh");

/*  ----- Example - 2 ----- */

// interface TakePhoto {
//   cameraMode: string;
//   filter: string;
//   burst: number;
// }

// interface Story {
//   createaStrory(): void;
// }

// class Instagram implements TakePhoto, Story {
//   constructor(
//     public cameraMode: string,
//     public filter: string,
//     public burst: number
//   ) {}

//   createaStrory(): void {
//     console.log("Story was created");
//   }
// }

// class Youtube implements TakePhoto {
//   constructor(
//     public cameraMode: string,
//     public filter: string,
//     public burst: number,
//     public short: string
//   ) {}
// }

/*  ----- Example - 3 ----- */

// abstract class TakePhoto {
//   constructor(public cameraMode: string, public filter: string) {}

//   abstract getSepia(): void;

//   getReelTime(): number {
//     return 8;
//   }
// }

// class Instagram extends TakePhoto {
//   constructor(
//     public cameraMode: string,
//     public filter: string,
//     public burst: number
//   ) {
//     super(cameraMode, filter);
//   }

//   getSepia(): void {
//     console.log("Sepia called");
//   }
// }

// const hitesh = new Instagram("test", "Test", 3);

// hitesh.getReelTime();

/*  ----- Example - 4 ----- */

// const score: Array<number> = [];
// const names: Array<string> = [];

// function identityOne(val: boolean | number): boolean | number {
//   return val;
// }

// function identityTwo(val: any): any {
//   return val;
// }

// function identityThree<Type>(val: Type): Type {
//   return val;
// }

// // identityThree("2")

// function identityFour<T>(val: T): T {
//   return val;
// }

// interface Bootle {
//   brand: string;
//   type: number;
// }

// // identityFour<Bootle>({})

// function getSearchProducts<T>(products: T[]): T | undefined {
//   const myIndex = 3;
//   return products[3];
// }

// const getMoreSearchProducts = <T>(products: T[]): T | undefined => {
//   const myIndex = 4;
//   return products[myIndex];
// };

/*  ----- Example - 5 ----- */

// interface Database {
//   connection: string;
//   username: string;
//   password: string;
// }

// function anotherFunction<T, U extends Database>(valOne: T, valTwo: U): object {
//   return {
//     valOne,
//     valTwo,
//   };
// }

// // anotherFunction(3, {});

// interface Quiz {
//   name: string;
//   type: string;
// }

// interface Course {
//   name: string;
//   author: string;
//   subjet: string;
// }

// class Sellable<T> {
//   public cart: T[] = [];

//   addToCart(product: T) {
//     this.cart.push(product);
//   }
// }

/*  ----- Example - 6 ----- */

function detectType(val: number | string) {
  if (typeof val === "string") {
    return val.toLowerCase();
  }
  return val + 3;
}

function provideId(id: string | null) {
  if (!id) {
    console.log("Please provide id");
    return;
  }
  id.toLowerCase();
}

function printALl(strs: string | string[] | null) {
  if (strs) {
    if (typeof strs === "object") {
      for (const s of strs) {
        console.log(s);
      }
    }
  } else if (typeof strs === "string") {
    console.log(strs);
  }
}

interface User {
  name: string;
  email: string;
}

interface Admin extends User {
  name: string;
  email: string;
  isAdmin: boolean;
}

function isAdminAccount(account: User | Admin) {
  if ("isAdmin" in account) {
    return account.isAdmin;
  }
}

function logValue(x: Date | string) {
  if (x instanceof Date) {
    console.log(x.toUTCString());
  } else {
    console.log(x.toLowerCase());
  }
}

/*  ----- Example - 7 ----- */

type Fish = { swim: () => void };
type Bird = { fly: () => void };

function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

function getFood(pet: Fish | Bird) {
  if (isFish(pet)) {
    pet;
    return "fish food";
  } else {
    pet;
    return "bird food";
  }
}

/*  ----- Example - 8 ----- */

//  discriminated Union

interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "sqaure";
  side: number;
}

interface Rectangle {
  kind: "rectangle";
  length: number;
  width: number;
}

type Shape = Circle | Square | Rectangle;

function getTrueShape(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius ** 2;
  }
  //   return shape.side * shape.side;
}

function getArea(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "sqaure":
      return shape.side * shape.side;
    case "rectangle":
      return shape.length * shape.width;
    default:
      const _defaultForShape: never = shape;
      return _defaultForShape;
  }
}

/*  ----- Example - 9 ----- */
