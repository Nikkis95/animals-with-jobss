//Titta i index.html och hitta den div där info om varje djur ska skrivas ut.
//Typa upp funktionens parameter

import { IAnimal } from "./IAnimal";

export default function renderAnimalInfo(animal: IAnimal) {

  const infoContainer = document.querySelector(".animal-info");

  if (!infoContainer) {
    console.error("Element with class 'animal-info' not found.");
    return;
  }

  infoContainer.innerHTML = "";

  const imageElement = document.createElement("img");
  imageElement.src = `./images/${animal.imageUrl}`;
  imageElement.alt = `Bild på ${animal.name}`;
  infoContainer.appendChild(imageElement);

  const titleElement = document.createElement("h2");
  titleElement.textContent = `${animal.name} the ${animal.kindOfAnimal}`; // Skriv ut djurets namn och typ av djur.
  infoContainer.appendChild(titleElement);

  const jobStatus = document.createElement("p");
  jobStatus.classList.add("job-status"); 
  const isCurrentlyEmployed = !animal.employmentEndDate;
  const employmentStatus = isCurrentlyEmployed ? "currently employed" : "not currently employed";

  const jobTitle = document.createElement("span");
  jobTitle.classList.add("job-title");
  jobTitle.textContent = animal.job;

  const workingStatus = document.createTextNode(` - ${employmentStatus}`); // Skapa en textnod för att visa anställningsstatusen
  jobStatus.appendChild(jobTitle);
  jobStatus.appendChild(workingStatus);
  infoContainer.appendChild(jobStatus);

  jobStatus.textContent = `${animal.job} - ${employmentStatus}`;
  infoContainer.appendChild(jobStatus);

  const ageElement = document.createElement("p"); // Skapa ett element för att visa åldern
  ageElement.classList.add("animal-age-status");
  const currentYear = 2026;
  const animalAge = currentYear - parseInt(animal.birthYear.toString(), 10); // Beräkna åldern genom att ta minus födelseåret från det aktuella året

  const ageText = document.createElement("span");
  ageText.className = "age";
  ageText.textContent = "Age";

  
  const ageValue = document.createTextNode(`: ${animalAge} years old.`);
  ageElement.appendChild(ageText); // Lägg till rubriken "Age" i elementet för ålder
  ageElement.appendChild(ageValue); 
  infoContainer.appendChild(ageElement);

  const skillsContainer = document.createElement("div");
  skillsContainer.className = "skills-container";

  const skillsTitle = document.createElement("span"); 
  skillsTitle.className = "skills-title"; 
  skillsTitle.textContent = "Skills"; 
  skillsContainer.appendChild(skillsTitle); // Lägg till rubriken "Skills" i container för färdigheter

  const ulElement = document.createElement("ul");

  let skillsList: string[] = []; // Skapa en array för att hålla färdigheterna
  if (Array.isArray(animal.skills)) {// Om det är en array, använd den direkt
    skillsList = animal.skills; 
  } else if (typeof animal.skills === "string") { // Om det är en sträng, konvertera den till en array med ett element
    skillsList = [animal.skills];
  };

  if (skillsList.length > 0) {
    skillsList.forEach(skill => { // loopa igenom varje skill och skapa ett list-item
      const liElement = document.createElement("li");
      liElement.textContent = skill;
      ulElement.appendChild(liElement);
    });


    skillsContainer.appendChild(ulElement);
    infoContainer.appendChild(skillsContainer);
  }
}



  //=====================================================//
  //Rendera ut bilden på djuret
  //Skriv ut djurets namn och typ av djur. Följ det här formatet: "Gina the Giraffe"
  //=====================================================//
  //=====================================================//
  //Skriv ut djurets jobb och om djuret är anställd just nu eller inte.
  //Följ formatet: "Trash Analyst - Currently (not) employed"
  //Använd template literals
  //=====================================================//
  //=====================================================//
  //Skriv ut djurets ålder (age). EJ året de är födda. Utan hur gamla de är.
  //Följ formatet:  Age: 9 years old.
  //Använd template literals
  //Bonus om du skriver ut rubriken "Age" med CSS.
  //=====================================================//
  //=====================================================//
  //Skriv ut en lista på djurets färdigheter
  //Följ formatet:    Skills:
  //                  Flying
  //                  Eating
  //Bonus om du skriver ut rubriken "Skills" med CSS.
  //=====================================================//

