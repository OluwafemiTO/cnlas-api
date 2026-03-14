export interface AdminLocationInput {
    officeBuilding: string;
    abbv: string;
    latitude: number;
    longitude: number;
}

export interface AdminLocationDeletionInput {
    officeBuilding: string;
    abbv: string;
}

export interface AdminLocationResponse {
    id: string;
    officeBuilding: string;
    abbv: string;
    latitude?: number;
    longitude?: number
}