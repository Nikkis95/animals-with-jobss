//Använd fetch för att hämta datan i data/data.json
//Använd try/catch och om anropet lyckas, returnera datan. Annars, returnera "null"
//Typa upp funktionen med vad den returnerar
export default async function fetchAnimals() {
    try {
        const response = await fetch("data/data.json");
        if (!response.ok) {
            throw new Error("Failed to fetch animals");
        }
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error("Error fetching animals:", error);
        return "Error fetching animals";
    }
}
