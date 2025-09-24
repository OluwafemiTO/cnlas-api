import { UserDetails } from "../../dtos/details.dto";
import { inputDetails } from "./details.service";
import { Request, Response } from "express";


export const userDetails = async (req: Request, res: Response) => {
    try {
        const input: UserDetails = req.body;
        if (!req.user || !req.user.role) {
            return res.status(400).json({ error: "User information is missing." });
        }
        input.role = req.user.role;
        await inputDetails(input);
        res.status(200).json({message: "Lecturer profile created successfully"});
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
};