// Define the input contract
export interface RegisterInput {
    name: string;
    email: string;
    password: string;
}

// Define the output contract
export interface RegisterResponse {
    name: string;
    email: string;
    role: string;
    token: string;
}

// Define the input contract
export interface LoginInput {
  email: string;
  password: string;
};

// Define the output contract
export interface LoginResponse {
    token: string;
};

export interface JwtPayload {
  userId: string;
  role: string;
}

export enum UserRole {
  ADMIN = "ADMIN",
  LECTURER = "LECTURER",
  STUDENT = "STUDENT"
}


export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}