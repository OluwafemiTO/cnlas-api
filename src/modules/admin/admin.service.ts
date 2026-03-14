import { AdminLocationDeletionInput, AdminLocationInput, AdminLocationResponse } from "../../dtos/admin.dto";
import * as adminHelpers from "../../helpers/admin.helpers";

export class AdminService {
    async newLocation(data: AdminLocationInput): Promise<AdminLocationResponse> {
        // Check if location already exists
        const existingLocation = await adminHelpers.getLocation(data.officeBuilding) || await adminHelpers.getLocation(data.abbv);
        if (existingLocation) {
            const error: any = new Error("Location already exists");
            error.statusCode = 400;
            throw error;
        }
        const newLocation = await adminHelpers.createLocation(data.officeBuilding, data.abbv, data.latitude, data.longitude);
        return {
            id: newLocation.id,
            officeBuilding: newLocation.officeBuilding,
            abbv: newLocation.abbv,
        };
    }

    async newDepartment(department: string) {
        // Check if department already exists
        const existingDepartment = await adminHelpers.getDepartment(department);
        if (existingDepartment) {
            const error: any = new Error("Department already exists");
            error.statusCode = 400;
            throw error;
        }
        return await adminHelpers.createDepartment(department);
    }

    async deleteDepartment(department: string) {
        // Check if department exists
        const existingDepartment = await adminHelpers.getDepartment(department);
        if (!existingDepartment) {
            const error: any = new Error("No such department exists");
            error.statusCode = 404;
            throw error;
        }
        await adminHelpers.deleteDepartment(existingDepartment.id);
    }

    async deleteLocation(data: AdminLocationDeletionInput) {
        // Check if location exists
        const existingLocation = await adminHelpers.getLocation(data.officeBuilding) || await adminHelpers.getLocation(data.abbv);
        if (!existingLocation) {
            const error: any = new Error("No such location exists");
            error.statusCode = 404;
            throw error;
        }
        await adminHelpers.deleteLocation(existingLocation.id);
    }
}