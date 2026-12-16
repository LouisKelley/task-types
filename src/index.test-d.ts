export interface Person {
    name: string;
    age: number;
    gender: 'male' | 'female';
}

export interface Employee extends Person {
    company: string;
}

export declare function getPersons(): Person[];

export declare function personToString(person: Person): string;
export declare function personToString(person: Employee): string;
