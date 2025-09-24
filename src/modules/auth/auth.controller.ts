import { LoginInput, RegisterInput } from "../../dtos/auth.dto";
import { loginUser, registerUser } from "./auth.service";
import { Request, Response } from "express";

export const register = async (req: Request, res: Response) => {
  try {
    const input: RegisterInput = req.body;
    const response = await registerUser(input);
    res.status(201).json(response);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
    try{
        const input: LoginInput = req.body;
        const response = await loginUser(input);
        res.status(200).json(response);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
}
