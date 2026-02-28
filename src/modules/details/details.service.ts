import { DateTime } from "luxon";
import { ScheduleDetails, UserDetails } from "../../dtos/details.dto";
import { findUserByEmail } from "../../helpers/auth.helpers";
import * as detailsHelpers from "../../helpers/details.helpers";
import * as adminHelpers from "../../helpers/admin.helpers"

export class DetailsService {
    async inputDetails(data: UserDetails) {
        const { email, department, officeBuilding, officeNumber } = data;
        
        const user = await findUserByEmail(email);
        if (!user) {
            const error: any = new Error(`User with email ${email} not found`);
            error.statusCode = 404;
            throw error;
        }

        const exists = await detailsHelpers.getLecturerByName(user.name);
        if (exists) {
            const error: any = new Error(`Lecturer with email ${email} already exists`);
            error.statusCode = 403;
            throw error;
        }

        const dept = await detailsHelpers.checkDepartmentExists(department);
        if (!dept) {
            const error: any = new Error(`Department '${department}' not found`);
            error.statusCode = 400;
            throw error;
        }

        const office = await detailsHelpers.checkOfficeExists(officeBuilding);
        if (!office) {
            const error: any = new Error(`Office in building '${officeBuilding}' not found`);
            error.statusCode = 400;
            throw error;
        }

        return await detailsHelpers.createLecturer(dept.id, office.id, user.id, officeNumber);
    }

    async displayAllDepartments() {
        return await detailsHelpers.getAllDepartments();
    }

    async displayAllLocations() {
        const locations = await detailsHelpers.getAllLocations();

        return locations.map((location) => ({
            type: 'Location',
            id: location.id,
            Name: location.officeBuilding,
            abbv: location.abbv,
            location: {
                Office_Building: location.officeBuilding,
                abbv: location.abbv,
                lat: location.latitude,
                lng: location.longitude
            }
        }));
    }

    async displayAllLecturersAndLocations() {
        const lecturers = await detailsHelpers.getAllLecturers();
        const locations = await detailsHelpers.getAllLocations();

        // Map lecturers
        const lecturersList = lecturers.map((lecturer: { user: { id: any; name: any; email: any; }; department: { department: any; }; office: { id: any; officeBuilding: any; abbv: any; latitude: any; longitude: any; }; officeNumber: any; }) => ({
            type: 'Lecturer',
            id: lecturer.user.id,
            Name: lecturer.user.name,
            Email: lecturer.user.email,
            Department: lecturer.department.department,
            location: {
                id: lecturer.office.id,
                Office_Building: lecturer.office.officeBuilding,
                abbv: lecturer.office.abbv,
                Office_Number: lecturer.officeNumber,
                lat: lecturer.office.latitude,
                lng: lecturer.office.longitude
            }
        }));

        // Map locations
        const locationsList = locations.map((location) => ({
            type: 'Location',
            id: location.id,
            Name: location.officeBuilding,
            abbv: location.abbv,
            location: {
                id: location.id,
                Office_Building: location.officeBuilding,
                abbv: location.abbv,
                lat: location.latitude,
                lng: location.longitude
            }
        }));

        // Combine both arrays
        return [...lecturersList, ...locationsList];
    }

    async displayAllLecturers() {
        const lecturers = await detailsHelpers.getAllLecturers();

        return lecturers.map((lecturer: { user: { id: any; name: any; email: any; }; department: { department: any; }; office: { officeBuilding: any; abbv: any; latitude: any; longitude: any; }; officeNumber: any; }) => ({
            type: 'Lecturer',
            id: lecturer.user.id,
            Name: lecturer.user.name,
            Email: lecturer.user.email,
            Department: lecturer.department.department,
            location: {
                Office_Building: lecturer.office.officeBuilding,
                abbv: lecturer.office.abbv,
                Office_Number: lecturer.officeNumber,
                lat: lecturer.office.latitude,
                lng: lecturer.office.longitude
            }
        }));
    }

    async displayLecturer(lecturerName: string) {
        const lecturer = await detailsHelpers.getLecturerByName(lecturerName);

        if (!lecturer) {
            const error: any = new Error(`Lecturer '${lecturerName}' not found`);
            error.statusCode = 404;
            throw error;
        }

        // ---- Compute availability ----
        const now = DateTime.local().setZone("Africa/Lagos");
        const currentTime = now.toFormat("HH:mm"); // "14:32"
        const today = now.toFormat("cccc").toUpperCase(); // "TUESDAY"

        console.log({ currentTime, today });

        // Filter schedules for today
        const todaySchedules = lecturer.schedules
            .filter((s: { dayOfWeek: string; }) => s.dayOfWeek === today)
            .sort((a: { startTime: string; }, b: { startTime: any; }) => a.startTime.localeCompare(b.startTime));

        let availabilityStatus = "UNAVAILABLE";
        let availableUntil = null;
        let nextAvailable = null;

        for (const schedule of todaySchedules) {
            if (currentTime >= schedule.startTime && currentTime <= schedule.endTime) {
                // Inside a slot
                availabilityStatus = "AVAILABLE";
                availableUntil = schedule.endTime;
                break;
            }

            if (currentTime < schedule.startTime) {
                // Next slot today
                nextAvailable = schedule.startTime;
                break;
            }
        }

        return {
            Name: lecturer.user.name,
            Email: lecturer.user.email,
            Department: lecturer.department.department,
            Office_Building: lecturer.office.officeBuilding,
            abbv: lecturer.office.abbv,
            Office_Number: lecturer.officeNumber,
            schedules: lecturer.schedules,
            availability: {
                status: availabilityStatus,
                message: availabilityStatus == 'AVAILABLE' 
                    ? 'Available until ' + availableUntil 
                    : nextAvailable != null 
                        ? 'Next available at ' + nextAvailable 
                        : 'No schedule found for today'
            }
        };
    }

    async createSchedule(data: ScheduleDetails) {
        // Step 1: Find lecturer
        const lecturer = await detailsHelpers.findLecturerByUserId(data.id);

        // Step 2: Check if schedule already exists
        await detailsHelpers.checkScheduleExists(lecturer.id, data.dayOfWeek, data.startTime, data.endTime);
        await detailsHelpers.checkScheduleOverlap(lecturer.id, data.dayOfWeek, data.startTime, data.endTime);

        // Step 3: Create schedule
        return await detailsHelpers.createNewSchedule(
            lecturer.id,
            data.dayOfWeek,
            data.startTime,
            data.endTime
        );
    }

    async deleteSchedule(userId: string, scheduleId: string) {
        return detailsHelpers.deleteSchedule(userId, scheduleId);
    }

    async displayBuilding(lecturerName: string) {
        const building = await adminHelpers.getLocation(lecturerName);

        if (!building) {
            const error: any = new Error(`Location '${lecturerName}' not found`);
            error.statusCode = 404;
            throw error;
        }

        // ---- Compute availability ----
        const now = DateTime.local().setZone("Africa/Lagos");
        const currentTime = now.toFormat("HH:mm"); // "14:32"
        const today = now.toFormat("cccc").toUpperCase(); // "TUESDAY"

        console.log({ currentTime, today });

        // Filter schedules for today
        const todaySchedules = building.schedules
            .filter((s: { dayOfWeek: string; }) => s.dayOfWeek === today)
            .sort((a: { startTime: string; }, b: { startTime: any; }) => a.startTime.localeCompare(b.startTime));

        let availabilityStatus = "CLOSED";
        let availableUntil = null;
        let nextAvailable = null;

        for (const schedule of todaySchedules) {
            if (currentTime >= schedule.startTime && currentTime <= schedule.endTime) {
                // Inside a slot
                availabilityStatus = "OPEN";
                availableUntil = schedule.endTime;
                break;
            }

            if (currentTime < schedule.startTime) {
                // Next slot today
                nextAvailable = schedule.startTime;
                break;
            }
        }

        return {
            Name: building.officeBuilding,
            abbv: building.abbv,
            schedules: building.schedules,
            availability: {
                status: availabilityStatus,
                message: availabilityStatus == 'OPEN' 
                    ? 'Closes by ' + availableUntil 
                    : nextAvailable != null 
                        ? 'Opens at ' + nextAvailable 
                        : 'Closed for today'
            }
        };
    }

    async createBuildingSchedule(data: ScheduleDetails) {
        // Step 1: Find lecturer
        const building = await detailsHelpers.getBuildingById(data.id);

        // Step 2: Check if schedule already exists
        await detailsHelpers.checkBuildingScheduleExists(building.id, data.dayOfWeek, data.startTime, data.endTime);
        await detailsHelpers.checkBuildingScheduleOverlap(building.id, data.dayOfWeek, data.startTime, data.endTime);

        // Step 3: Create schedule
        return await detailsHelpers.createNewBuildingSchedule(
            building.id,
            data.dayOfWeek,
            data.startTime,
            data.endTime
        );
    }

    async deleteBuildingSchedule(buildingId: string, scheduleId: string) {
        return detailsHelpers.deleteBuildingSchedule(buildingId, scheduleId);
    }
}