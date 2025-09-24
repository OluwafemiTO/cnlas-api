import { AdminLocationInput, AdminLocationResponse } from "../../dtos/admin.dto";
import { createDepartment, createLocation, getDepartment, getLocation } from "../../helpers/admin.helpers";

export const newLocation = async (data: AdminLocationInput): Promise<AdminLocationResponse> => {
    const { officeBuilding, abbv } = data;
    // Check if location already exists
    const existingLocation = await getLocation(officeBuilding) || await getLocation(abbv);
    if (existingLocation) {
        throw new Error("Location already exists");
    }
    const newLocation =  await createLocation(data.officeBuilding, data.abbv, data.latitude, data.longitude);
    return {
        id: newLocation.id,
        officeBuilding: newLocation.officeBuilding,
        abbv: newLocation.abbv,
    };
};

export const newDepartment = async (department: string) => {
    // Check if department already exists
    const existingDepartment = await getDepartment(department);
    if (existingDepartment) {
        throw new Error("Department already exists");
    }
    return await createDepartment(department);
};
