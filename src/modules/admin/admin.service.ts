import { AppError } from "../../config/appError.config";
import { AdminLocationInput, AdminLocationResponse } from "../../dtos/admin.dto";
import *  as adminHelpers from "../../helpers/admin.helpers";

export const newLocation = async (data: AdminLocationInput): Promise<AdminLocationResponse> => {
    const { officeBuilding, abbv } = data;
    // Check if location already exists
    const existingLocation = await adminHelpers.getLocation(officeBuilding) || await adminHelpers.getLocation(abbv);
    if (existingLocation) {
        throw new AppError("Location Already Exists", 400);
    }
    const newLocation =  await adminHelpers.createLocation(data.officeBuilding, data.abbv, data.latitude, data.longitude);
    return {
        id: newLocation.id,
        officeBuilding: newLocation.officeBuilding,
        abbv: newLocation.abbv,
    };
};

export const newDepartment = async (department: string) => {
    // Check if department already exists
    const existingDepartment = await adminHelpers.getDepartment(department);
    if (existingDepartment) {
        throw new AppError("Department already exists", 400);
    }
    return await adminHelpers.createDepartment(department);
};

export const deleteDepartment = async (department: string) => {
    // Check if department already exists
    const existingDepartment = await adminHelpers.getDepartment(department);
    if (!existingDepartment) {
        throw new AppError("No such department exists", 400);
    }
    await adminHelpers.deleteDepartment(existingDepartment.id)
}

export const deleteLocation = async (data: AdminLocationInput) => {
    const { officeBuilding, abbv } = data;
    // Check if department already exists
    const existingLocation =  await adminHelpers.getLocation(officeBuilding) || await adminHelpers.getLocation(abbv);
    if (!existingLocation) {
        throw new AppError("No such location exists", 400);
    }
    await adminHelpers.deleteLocation(existingLocation.id)
}
