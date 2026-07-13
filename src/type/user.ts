export type User = {
  id?: number;
  username: string;
  age: number;
  role: string;
};

export function isUser(obj: any): obj is User {
  return typeof obj.username === "string" && typeof obj.age === "number" && typeof obj.role === "string";
}