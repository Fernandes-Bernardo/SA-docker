export type Area = {
  id?: number;
  description: string;
  name: string;
};

export function isArea(obj: any): obj is Area {
  return typeof obj.name === "string" && typeof obj.description === "string"; 
}