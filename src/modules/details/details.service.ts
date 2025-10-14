import { DateTime } from "luxon";
import { AppError } from "../../config/appError.config";
import { ScheduleDetails, UserDetails } from "../../dtos/details.dto";
import { findUserByEmail } from "../../helpers/auth.helpers";
import * as detailsHelpers from "../../helpers/details.helpers";

export const inputDetails = async (data: UserDetails) => {
    const { email, department, officeBuilding, officeNumber, } = data;
    const user = await findUserByEmail(email);
    if (!user) {
        throw new AppError(`User with email ${email} not found`, 400);
    }

    const dept = await detailsHelpers.checkDepartmentExists(department);
    if (!dept) {
        throw new AppError(`Department '${department}' not found`, 400);
    }

    const office = await detailsHelpers.checkOfficeExists(officeBuilding);
    if (!office) {
        throw new AppError(`Office in building '${officeBuilding}' not found`, 400);
    }

    const lecturer = await detailsHelpers.createLecturer(dept.id, office.id, user.id, officeNumber)
}

export const displayAllDepartments = async () => {
    return await detailsHelpers.getAllDepartments()
}

export const displayAllLocations = async () => {
    return await detailsHelpers.getAllLocations()
}

// TODO: Implementthe lecturer things ASAP
export const displayAllLecturers = async () => {
    const lecturers = await detailsHelpers.getAllLecturers()

    return lecturers.map((lecturer) => ({
    Name: lecturer.user.name,
    Email: lecturer.user.email,
    Department: lecturer.department.department,
    Office_Building: lecturer.office.officeBuilding,
    abbv: lecturer.office.abbv,
    Office_Number: lecturer.officeNumber,
  }));
}

export const displayLecturer = async (lecturerName: string) => {
    const lecturer = await detailsHelpers.getLecturerByName(lecturerName)

    if (!lecturer) return null; // handle not found case

    // ---- Compute availability ----
  const now = DateTime.local().setZone("Africa/Lagos")
  const currentTime = now.toFormat("HH:mm") // "14:32"
  const today = now.toFormat("cccc").toUpperCase() // "TUESDAY"

  console.log({ currentTime, today })

// Filter schedules for today
  const todaySchedules = lecturer.schedules
    .filter(s => s.dayOfWeek === today)
    .sort((a, b) => a.startTime.localeCompare(b.startTime))

  let availabilityStatus = "UNAVAILABLE"
  let availableUntil = null
  let nextAvailable = null

  for (const schedule of todaySchedules) {
    if (currentTime >= schedule.startTime && currentTime <= schedule.endTime) {
      // Inside a slot
      availabilityStatus = "AVAILABLE"
      availableUntil = schedule.endTime
      break
    }

    if (currentTime < schedule.startTime) {
      // Next slot today
      nextAvailable = schedule.startTime;
      break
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
            message: availabilityStatus == 'AVAILABLE' ? 'Available until ' + availableUntil : nextAvailable != null ? 'Next available at ' + nextAvailable : 'No schedule found for today'
        }
    };
}

export const createSchedule = async (
 data: ScheduleDetails
) => {
  // Step 1: Find lecturer
  const lecturer = await detailsHelpers.findLecturerByUserId(data.userId);

  // Step 2: Check if schedule already exists
  await detailsHelpers.checkScheduleExists(lecturer.id, data.dayOfWeek, data.startTime, data.endTime);
  await detailsHelpers.checkScheduleOverlap(lecturer.id, data.dayOfWeek, data.startTime, data.endTime)

  // Step 3: Create schedule
  return await detailsHelpers.createNewSchedule(
    lecturer.id,
    data. dayOfWeek,
    data.startTime,
    data.endTime
  );
};

export const deleteSchedule = async (userId: string, scheduleId: string) => {
    return detailsHelpers.deleteSchedule(userId, scheduleId)
}