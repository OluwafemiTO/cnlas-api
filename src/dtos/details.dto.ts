import { WeekDay } from "@prisma/client";

export interface UserDetails {
    email: string;
    department: string;
    officeBuilding: string;
    officeNumber: string;
}

export interface ScheduleDetails{
    userId: string,
    dayOfWeek: WeekDay,
    startTime: string,
    endTime: string
}