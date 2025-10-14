import { WeekDay } from "@prisma/client";
import prisma from "../config/db.config";
import { AdminLocationResponse } from "../dtos/admin.dto";
import { getDepartment, getLocation } from "./admin.helpers";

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
            abbv: true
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
  return departments.map((d) => d.department);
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
          abbv: true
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
            dayOfWeek: true,
            startTime: true,
            endTime: true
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


export const deleteSchedule = async (userId: string, scheduleId: string) => {
  // Find lecturer from userId
  const lecturer = await prisma.lecturer.findUnique({
    where: { userId }
  })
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
