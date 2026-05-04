let salon = {
    name: "Petmania Salon",
    hours: {
        open: "8:00 AM",
        close: "5:00 PM"
    },
    phone: "665-119-7356",
    address: {
        street: "151 Tecatito Rd",
        city: "San Diego",
        state: "CA",
        zip: "91981"
    }
};

function displaySalonInfo() {
    let info = "Welcome to " + salon.name + "! our salon is located at " + salon.address.street + ", " + salon.address.city + ", " + salon.address.state + " " + salon.address.zip + ". Our hours of operation are from " + salon.hours.open + " to " + salon.hours.close + ". You can contact us at " + salon.phone + ".";

    document.getElementById("salonInfo").innerHTML = info;
}
displaySalonInfo();