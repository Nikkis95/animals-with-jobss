//Använd fetch för att hämta datan i data/data.json
//Använd try/catch och om anropet lyckas, returnera datan. Annars, returnera "null"
//Typa upp funktionen med vad den returnerar

import { IAnimal } from "./IAnimal.js";

export default async function fetchAnimals(): Promise<IAnimal[] | string> { // Typa upp funktionen så att den returnerar antingen en array av IAnimal-objekt eller en sträng (i fall av fel)
  try {
    const response = await fetch("data/data.json");

    if (!response.ok) {
      throw new Error("Failed to fetch animals");
    }
    const data: IAnimal[] = await response.json();
    return data;

  } catch (error) {
    console.error("Error fetching animals:", error);
    return "Error fetching animals";
  }
}
