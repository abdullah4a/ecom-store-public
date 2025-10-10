export interface IProduct {
  id: number;
  name: string;
  category: ICategory;
  price: number;
  description: string;
}
export interface ICategory {
  id: number;
  name: string;
  description: string;
}