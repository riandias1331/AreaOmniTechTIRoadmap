// interface

export interface IUser {
    name: string;
    age: number;
    isActive: boolean;
    hobbies: string[];
}

export interface person {
    name: string;
    age: number;
    lastname: string;
    adulto?: boolean;
}

export interface car{
    brand: string;
    model: string;
    year: number;
    isElectric?: boolean; // Optional property
}

// extends
export interface IEmployee extends IUser {
    employeeId: number;
    position: string;
}

export interface IProduct extends car {
    price: number;
    inStock: boolean;
}