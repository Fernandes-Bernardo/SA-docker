export type Role = {
  id?: number;
  description: string;
  name: string;
};

export function isRole(obj: any): obj is Role {
  return typeof obj.name === "string" && typeof obj.description === "string"; 
}