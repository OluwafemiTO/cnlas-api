import { WeekDay } from "../../prisma/generated/prisma/client"
import prisma from "../config/db.config";
import { AdminLocationResponse } from "../dtos/admin.dto";
import { getDepartment, getLocation } from "./admin.helpers";
import { DateTime } from "luxon";

export const createLecturer = async (departmentId: string, officeId: string, userId: string, officeNumber: string) => {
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

export const getAllLocations = async (): Promise<AdminLocationResponse[]> => {
    return prisma.locations.findMany({
        select: {
            id: true,
            officeBuilding: true,
            abbv: true,
            latitude: true,
            longitude: true
        },
  });
}

export const getAllDepartments = async (): Promise<string[]> => {
  const departments = await prisma.department.findMany({
    select: {
      department: true,
    },
  });

  // Extract just the string values
  return departments.map((d: any) => d.department);
};

export const getAllLecturers = async () => {
  return await prisma.lecturer.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      department: {
        select: {
          id: true,
          department: true,
        },
      },
      office: {
        select: {
          id: true,
          officeBuilding: true,
          abbv: true,
          latitude: true,
          longitude: true
        },
      },
    },
  });
};

export const getLecturerByName = async (name: string) => {
  return await prisma.lecturer.findFirst({
    where: {
        user: {
            is: {
                name
            }
        }
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      department: {
        select: {
          id: true,
          department: true,
        },
      },
      office: {
        select: {
          id: true,
          officeBuilding: true,
          abbv: true
        },
      },
      schedules: {
        select:{
            id: true,
            dayOfWeek: true,
            startTime: true,
            endTime: true,
        }
      }
    },
  });
};

/**
 * Finds a lecturer by their associated userId.
 */
export const findLecturerByUserId = async (userId: string) => {
  const lecturer = await prisma.lecturer.findUnique({ where: { userId } });
  if (!lecturer) throw new Error("Lecturer not found");
  return lecturer;
};

/**
 * Checks if a schedule already exists for the lecturer at the same day and time.
 */
export const checkScheduleExists = async (
  lecturerId: string,
  dayOfWeek: WeekDay,
  startTime: string,
  endTime: string
) => {
  const existing = await prisma.schedule.findFirst({
    where: { lecturer_Id: lecturerId, dayOfWeek, startTime, endTime },
  });
  if (existing) throw new Error("Schedule already exists for this time slot");
};



/**
 * Strictly validates and normalizes a time string to 24-hour format "HH:mm".
 * Example: "01:05" ✅, "13:05" ✅, "1:05" ❌, "25:00" ❌
*/
export const normalizeAndValidateTime = (time: string): string => {
  // Must match exactly 2-digit hour, colon, 2-digit minute
  const validFormat = /^([01]\d|2[0-3]):([0-5]\d)$/;
  if (!validFormat.test(time)) {
    throw new Error(`Invalid time format: ${time}. Use 24-hour format (HH:mm).`);
  }
  
  const parsed = DateTime.fromFormat(time, "HH:mm");
  if (!parsed.isValid) {
    throw new Error(`Invalid time value: ${time}`);
  }
  
  return parsed.toFormat("HH:mm"); // Always normalized (zero-padded)
};

/**
 * Ensures no overlapping schedule exists for the lecturer on a given day.
 * 24-hour strict check — e.g., 01:05 ≠ 13:05.
*/
export const checkScheduleOverlap = async (
  lecturerId: string,
  dayOfWeek: WeekDay,
  rawStart: string,
  rawEnd: string
) => {
  const startTime = normalizeAndValidateTime(rawStart);
  const endTime = normalizeAndValidateTime(rawEnd);
  
  const newStart = DateTime.fromFormat(startTime, "HH:mm");
  const newEnd = DateTime.fromFormat(endTime, "HH:mm");
  
  if (newEnd <= newStart) {
    throw new Error("End time must be after start time.");
  }
  
  // Fetch all schedules for that lecturer and weekday
  const existingSchedules = await prisma.schedule.findMany({
    where: { lecturer_Id: lecturerId, dayOfWeek },
    select: { id: true, startTime: true, endTime: true },
  });
  
  for (const ex of existingSchedules) {
    const exStart = DateTime.fromFormat(ex.startTime, "HH:mm");
    const exEnd = DateTime.fromFormat(ex.endTime, "HH:mm");
    
    // Check if ranges overlap
    const overlaps = exStart < newEnd && exEnd > newStart;
    
    if (overlaps) {
      throw new Error(
        `Schedule conflict with existing slot (${exStart.toFormat("HH:mm")}–${exEnd.toFormat("HH:mm")}).`
      );
    }
  }
};


/**
 * Creates a new schedule entry in the database.
*/
export const createNewSchedule = async (
  lecturerId: string,
  dayOfWeek: WeekDay,
  startTime: string,
  endTime: string
) => {
  return await prisma.schedule.create({
    data: {
      dayOfWeek,
      startTime,
      endTime,
      lecturer: { connect: { id: lecturerId } },
    },
  });
};

// TODO: Handle schedule deletion
export const deleteSchedule = async (userId: string, scheduleId: string) => {
  // Find lecturer from userId
  const lecturer = await findLecturerByUserId(userId)
  if (!lecturer) throw new Error("Lecturer not found");
  
  // Find schedule by ID and ensure it belongs to lecturer
  const schedule = await prisma.schedule.findUnique({
    where: { id: scheduleId }
  })
  
  if (!schedule || schedule.lecturer_Id !== lecturer.id) {
    throw new Error("Schedule not found or not owned by this lecturer")
  }
  
  // Delete it
  await prisma.schedule.delete({
    where: { id: scheduleId }
  })
  
  return schedule
}


export const getBuildingById = async (buildingId: string) => {
  const building = await prisma.locations.findFirst({ where: { id: buildingId } })
  if(!building) throw new Error("Builidng not found")
    return building
}

/**
 * Checks if a schedule already exists for the Building at the same day and time.
*/
export const checkBuildingScheduleExists = async (
  buildingId: string,
  dayOfWeek: WeekDay,
  startTime: string,
  endTime: string
) => {
  const existing = await prisma.schedule.findFirst({
      where: { buildingId: buildingId, dayOfWeek, startTime, endTime },
    })
  if (existing) throw new Error("Schedule already exists for this time slot")
}

/**
 * Ensures no overlapping schedule exists for the building on a given day.
 * 24-hour strict check — e.g., 01:05 ≠ 13:05.
*/
export const checkBuildingScheduleOverlap = async (
  buildingId: string,
  dayOfWeek: WeekDay,
  rawStart: string,
  rawEnd: string
) => {
  const startTime = normalizeAndValidateTime(rawStart);
  const endTime = normalizeAndValidateTime(rawEnd);

  const newStart = DateTime.fromFormat(startTime, "HH:mm");
  const newEnd = DateTime.fromFormat(endTime, "HH:mm");

  if (newEnd <= newStart) {
    throw new Error("End time must be after start time.");
  }

  // Fetch all schedules for that lecturer and weekday
  const existingSchedules = await prisma.schedule.findMany({
      where: { buildingId: buildingId, dayOfWeek },
      select: { id: true, startTime: true, endTime: true },
    });
  
  for(const ex of existingSchedules) {
    const exStart = DateTime.fromFormat(ex.startTime, "HH:mm");
    const exEnd = DateTime.fromFormat(ex.endTime, "HH:mm");

    // Check if ranges overlap
    const overlaps = exStart < newEnd && exEnd > newStart;

    if (overlaps) {
        throw new Error(`Schedule conflict with existing slot (${exStart.toFormat("HH:mm")}–${exEnd.toFormat("HH:mm")}).`);
    }
  }
};


/**
 * Creates a new schedule entry in the database.
*/
export const createNewBuildingSchedule = async (
  buildingId: string,
  dayOfWeek: WeekDay,
  startTime: string,
  endTime: string
) => {
  return await prisma.schedule.create({
    data: {
      dayOfWeek,
      startTime,
      endTime,
      building: { connect: { id: buildingId } },
    },
  });
};


export const deleteBuildingSchedule = async (buildingId: string, scheduleId: string) => {
  // Find building from userId
  const building = await getBuildingById(buildingId)
  if(!building) throw new Error("Builidng not found")
    
  // Find schedule by ID and ensure it belongs to building
  const schedule = await prisma.schedule.findUnique({
    where: { id: scheduleId }
  })
  
  if (!schedule || schedule.buildingId !== building.id) {
    throw new Error("Schedule not found or not owned by this building")
  }

  // Delete it
  await prisma.schedule.delete({
    where: { id: scheduleId }
  })
  
  return schedule
}
