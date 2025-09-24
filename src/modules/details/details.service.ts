import { UserDetails } from "../../dtos/details.dto";
import { findUserByEmail } from "../../helpers/auth.helpers";
import { checkDepartmentExists, checkIfLecturer, checkOfficeExists, createLecturer } from "../../helpers/details.helpers";

export const inputDetails = async (data: UserDetails) => {
    const { email, department, officeBuilding, officeNumber, role } = data;
    const user = await findUserByEmail(email);
    if (!user) {
        throw new Error(`User with email ${email} not found`);
    }
    const isLecturer = await checkIfLecturer(role);
    if (!isLecturer) {
        throw new Error(`User with email ${email} is not a lecturer`);
    }

    const dept = await checkDepartmentExists(department);
    if (!dept) {
        throw new Error(`Department '${department}' not found`);
    }
    
    const office = await checkOfficeExists(officeBuilding);
    if (!office) {
        throw new Error(`Office in building '${officeBuilding}' not found`);
    }
    
    const lecturer = await createLecturer(dept.id, office.id, user.id, officeNumber) 
}