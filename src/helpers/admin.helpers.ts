import e from "express";
import prisma from "../config/db.config";

export const createLocation = async (officeBuilding: string, abbv: string, latitude: number, longitude: number) => {
    return await prisma.locations.create({
        data: {
            officeBuilding,
            abbv,
            latitude,
            longitude,
        },
    });
};

export const createDepartment = async (department: string) => {
    return await prisma.department.create({
        data: {
            department: department,
        },
    });
}

export const deleteLocation = async (id: number) => {
    return await prisma.locations.delete({
        where: { id }
    });
}

export const deleteDepartment = async (id: number) => {
    return await prisma.department.delete({
        where: { id }
    });
}

export const updateLocation = async (id: number, officeBuilding: string, latitude: number, longitude: number) => {
    return await prisma.locations.update({
        where: { id },
        data: {
            officeBuilding,
            latitude,
            longitude,
        },
    });
}

export const updateDepartment = async (id: number, department: string) => {
    return await prisma.department.update({
        where: { id },
        data: {
            department,
        },
    });
}

export const getLocation = async (name: string) => {
    return await prisma.locations.findFirst(
        { where:
            {
                OR: [
                { abbv: { contains: String(name) } },
                { officeBuilding: { contains: String(name) } }
                ]
            }
        }
    );
}

export const getDepartment = async (name: string) => {
    return await prisma.department.findFirst({
        where: { department: { contains: String(name) } }
    });
}
