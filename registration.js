let pet1 = {
    name: "Gaia",
    age: 2,
    gender: "Female",
    type: "Cat",
    service: "Haircut",
    breed: "Common Shorthair"
};

let pet2 = {
    name: "Copita",
    age: 1,
    gender: "Female",
    type: "Cat",
    service: "Nail Trimming",
    breed: "Common Shorthair"
};

let pet3 = {
    name: "Rufus",
    age: 13,
    gender: "Male",
    type: "Dog",
    service: "Bath",
    breed: "Mutt"
};

function Pet(name, age, type, breed, gender, service) {
    this.name = name;
    this.age = age;
    this.type = type;
    this.breed = breed;
    this.gender = gender;
    this.service = service;
}

let pet4 = new Pet("Lisa", 9, "Dog","Boxer", "Female", "Bath");
let pet5 = new Pet("Chappie", 1,"Dog", "Chihuahua", "Female", "Nail Trimming");
let pet6 = new Pet("Simba", 6, "Dog", "Beagle", "Male", "Full Grooming");

let petsList = [pet1, pet2, pet3, pet4, pet5, pet6];
function displayRow(pet, index) {
    let row = "<tr>";
    row += "<td>" + pet.name + "</td>";
    row += "<td>" + pet.age + "</td>";
    row += "<td>" + pet.type + "</td>";
    row += "<td>" + pet.gender + "</td>";
    row += "<td>" + pet.service + "</td>";
    row += "<td>" + pet.breed + "</td>";
    row += "<td><button class='btn btn-danger btn-sm' onclick='deletePet(" + index + ")'>Delete</button></td>";//weird red button
    row += "</tr>";
    return row;
}

function displayPets() {
    let output = "";
    for (let i = 0; i < petsList.length; i++) {
        output += displayRow(petsList[i], i);
    }
    document.getElementById("petsTable").innerHTML = output;
}

function deletePet(index) {
    petsList.splice(index, 1);
    displayPets();
}

function registerPet() {
    let name = document.getElementById("petName").value;
    let age = document.getElementById("petAge").value;
    let type = document.getElementById("petType").value;
    let breed = document.getElementById("petBreed").value;
    let gender = document.getElementById("petGender").value;
    let service = document.getElementById("petService").value;
    let newPet = new Pet(name, age, type, breed, gender, service);
    petsList.push(newPet);
    displayPets();
    resetForm();
}

function resetForm() {
    document.getElementById("petName").value = "";
    document.getElementById("petAge").value = "";
    document.getElementById("petType").value = "";
    document.getElementById("petBreed").value = "";
    document.getElementById("petGender").value = "";
    document.getElementById("petService").value = "";
}
displayPets();

function loadServices() {
    let saved = localStorage.getItem("servicesList");
    if (saved) {
        let servicesList = JSON.parse(saved);
        let dropdown = document.getElementById("petService");
 
        for (let i = 0; i < servicesList.length; i++) {
            let option = "<option value='" + servicesList[i].name + "'>" + servicesList[i].name + "</option>";
            dropdown.innerHTML += option;
        }
    }
}
 
loadServices();