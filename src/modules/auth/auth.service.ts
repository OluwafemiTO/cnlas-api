import { AppError } from "../../config/appError.config";
import { LoginInput, LoginResponse, RegisterInput, RegisterResponse } from "../../dtos/auth.dto";
import { comparePasswords, createUser, findUserByEmail, genToken, hashPassword } from "../../helpers/auth.helpers";

export const registerUser = async (data: RegisterInput): Promise<RegisterResponse> => {


  // Check if user already exists
  const existingUser = await findUserByEmail(data.email);
  if (existingUser) {
    throw new AppError("User already exists", 400);
  }

  // Hash password
  const hashedPassword = await hashPassword(data.password);

  // Create user
  const user = await createUser(data.name, data.email, hashedPassword);

  return {
        name: user.name,
        email: user.email,
        role: user.role,
        token: genToken(user.id, user.role)
  };
};

export const loginUser = async (data: LoginInput): Promise<LoginResponse> => {
  // Find user by email
  const user = await findUserByEmail(data.email);
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // Check password
  const isPasswordValid = await comparePasswords(data.password, user.password);
  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  // Generate token
  const token = genToken(user.id, user.role);

  return { token };
};
