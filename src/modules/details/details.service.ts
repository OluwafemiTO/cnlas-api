import { AppError } from "../../config/appError.config";
import { UserDetails } from "../../dtos/details.dto";
import { findUserByEmail } from "../../helpers/auth.helpers";
import { checkDepartmentExists, checkIfLecturer, checkOfficeExists, createLecturer, getAllDepartments, getAllLocations } from "../../helpers/details.helpers";

export const inputDetails = async (data: UserDetails) => {
    const { email, department, officeBuilding, officeNumber, role } = data;
    const user = await findUserByEmail(email);
    if (!user) {
        throw new AppError(`User with email ${email} not found`, 400);
    }
    const isLecturer = await checkIfLecturer(role);
    if (!isLecturer) {
        throw new AppError(`User with email ${email} is not a lecturer`, 400);
    }

    const dept = await checkDepartmentExists(department);
    if (!dept) {
        throw new AppError(`Department '${department}' not found`, 400);
    }
    
    const office = await checkOfficeExists(officeBuilding);
    if (!office) {
        throw new AppError(`Office in building '${officeBuilding}' not found`, 400);
    }
    
    const lecturer = await createLecturer(dept.id, office.id, user.id, officeNumber) 
}

export const displayAllDepartments = async () => {
    return await getAllDepartments()
}

export const displayAllLocations = async () => {
    return await getAllLocations()
}
