import { WeekDay } from "../../prisma/generated/prisma/client"

export interface UserDetails {
    email: string;
    department: string;
    officeBuilding: string;
    officeNumber: string;
}

export interface ScheduleDetails{
    id: string,
    dayOfWeek: WeekDay,
    startTime: string,
    endTime: string
}