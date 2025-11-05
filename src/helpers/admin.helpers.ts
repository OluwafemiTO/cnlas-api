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

export const deleteLocation = async (id: string) => {
    return await prisma.locations.delete({
        where: { id }
    });
}

export const deleteDepartment = async (id: string) => {
    return await prisma.department.delete({
        where: { id }
    });
}

/**
 * @param id
 * @param officeBuilding
 * @param latitude
 * @param longitude
 * @returns
 *
 * @descriptioN This is a method to Update the data daved in the Location db
 * // TODO: Might Eventually Remove
 */
export const updateLocation = async (id: string, officeBuilding: string, latitude: number, longitude: number) => {
    return await prisma.locations.update({
        where: { id },
        data: {
            officeBuilding,
            latitude,
            longitude,
        },
    });
}

export const updateDepartment = async (id: string, department: string) => {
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
            },
            include: {
                schedules: {
                    select:{
                        id: true,
                        dayOfWeek: true,
                        startTime: true,
                        endTime: true,
                    }
                }
            }
        }
    );
}

export const getDepartment = async (name: string) => {
    return await prisma.department.findFirst({
        where: { department: { contains: String(name) } }
    });
}
