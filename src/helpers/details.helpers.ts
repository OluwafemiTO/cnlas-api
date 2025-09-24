import prisma from "../config/db.config";
import { getDepartment, getLocation } from "./admin.helpers";

export const createLecturer = async (departmentId: number, officeId: number, userId: string, officeNumber: string) => {
    // Logic to create a lecturer record in the database
    const newLecturer = await prisma.lecturer.create({
        data: {
            officeNumber,
            office: {
                connect: { id: officeId }
            },
            department: {
                connect: { id: departmentId }
            },
            user: {
                connect: { id: userId }
            }
        }
    });
};

export const checkOfficeExists = async (officeBuilding: string) => {
    return await getLocation(officeBuilding);
};

export const checkDepartmentExists = async (department: string) => {
    return await getDepartment(department);
};

export const checkIfLecturer = async (role: string): Promise<boolean> => {
    return role === "LECTURER";
}

