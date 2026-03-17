export enum Role {
  Developer = 'developer',
  Superadmin = 'superadmin',
  Customer = 'customer'
}

export type User = {
  id: string;
  name: string;
  role: Role;
};









