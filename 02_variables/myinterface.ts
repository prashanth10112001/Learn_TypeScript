interface User {
  readonly dbId: number;
  email: string;
  userId: number;
  googleId?: string;
  //   startTrial: () => string;
  startTrial(): string;
  getCoupon(couponName: string, value: number): number;
}

interface User {
  githubToken: string;
}

interface Admin extends User {
  role: "admin" | "ta" | "learner";
}

const paisa: Admin = {
  dbId: 22,
  role: "admin",
  email: "h@h.com",
  userId: 211,
  githubToken: "github",
  startTrial: () => {
    return "trail started";
  },
  getCoupon: (name: "hitesh10", off: 10) => {
    return 10;
  },
};

paisa.email = "hjd@.com";
// paisa.dbId= 1; //error

export {};
