//Titta i index.html och hitta den UL där listan på djur ska skrivas ut.
//Rendera ut en lista över djurens namn på skärmen
//Varje list-item ska ha en event-lyssnare som kallar på "renderAnimalInfo"
//Typa upp funktionens parameter
import renderAnimalInfo from "./renderAnimalInfo.js";
export function renderListOfAnimals(animals) {
    const list = document.querySelector(".list-of-animals ul");
    if (!list) {
        console.error("Element with <ul> 'animal-list' not found");
        return;
    }
    list.innerHTML = "";
    animals.forEach((animal) => {
        const listItem = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "animal-button";
        button.textContent = animal.name;
        button.addEventListener("click", () => {
            renderAnimalInfo(animal);
        });
        listItem.appendChild(button);
        list.appendChild(listItem);
    });
}
