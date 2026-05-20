export interface IAnimal {
    name: string;
    kindOfAnimal: string;
    job: string;
    skills: string | string[];
    birthYear: string | number;
    imageUrl: string;
    employmentStartDate: string;
    employmentEndDate: string; // alla har inte denna, så den är inte obligatorisk

}
