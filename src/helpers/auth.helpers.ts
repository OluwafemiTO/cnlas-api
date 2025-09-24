import prisma from "../config/db.config";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserRole } from "../dtos/auth.dto";

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  const salt = await bcrypt.genSalt(saltRounds);
  return await bcrypt.hash(password, salt);
}

export const comparePasswords = async (password: string, hashedPassword: string): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = async (name: string, email: string, hashedPassword: string) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: role(email),
    },
  });
};

export const role = (email: string) => {
    if (email.endsWith('@babcock.edu.ng')) {
        return UserRole.LECTURER;
    } else if (email.endsWith('@student.babcock.edu.ng')) {
        return UserRole.STUDENT;
    } else {
        throw new Error('Invalid email domain.');
    }
};

export const genToken = (userId: string, role: string): string => {
    const TOKEN: string = jwt.sign(
        {userId, role}, 
        process.env.JWT_SECRET as string, 
        {expiresIn: '720h'}
    );
    return TOKEN;
};
