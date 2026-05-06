export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: {
    color: string;
    type: string;
  };
  address: {
    address: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  company: {
    name: string;
    title: string;
    department: string;
  };
  university: string;
  bank: {
    cardType: string;
    currency: string;
  };
  role: string;
}
 
export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
 
export type SortField = 'firstName' | 'age' | 'gender' | 'company';
export type SortDirection = 'asc' | 'desc';