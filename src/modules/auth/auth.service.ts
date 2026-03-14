import { LoginInput, LoginResponse, RegisterInput, RegisterResponse } from "../../dtos/auth.dto";
import { comparePasswords, createUser, findUserByEmail, genToken, hashPassword } from "../../helpers/auth.helpers";

export class AuthService {
    async registerUser(data: RegisterInput): Promise<RegisterResponse> {
        // Check if user already exists
        const existingUser = await findUserByEmail(data.email);
        if (existingUser) {
            const error: any = new Error("User already exists");
            error.statusCode = 400;
            throw error;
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
    }

    async loginUser(data: LoginInput): Promise<LoginResponse> {
        // Find user by email
        const user = await findUserByEmail(data.email);
        if (!user) {
            const error: any = new Error("Invalid email or password");
            error.statusCode = 401;
            throw error;
        }

        // Check password
        const isPasswordValid = await comparePasswords(data.password, user.password);
        if (!isPasswordValid) {
            const error: any = new Error("Invalid email or password");
            error.statusCode = 401;
            throw error;
        }

        // Generate token
        const token = genToken(user.id, user.role);

        return { token };
    }
}