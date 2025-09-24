export interface AdminLocationInput {
    officeBuilding: string;
    abbv: string;
    latitude: number;
    longitude: number;
}

export interface AdminLocationResponse {
    id: number;
    officeBuilding: string;
    abbv: string;
}