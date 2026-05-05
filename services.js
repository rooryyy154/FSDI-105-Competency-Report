function Service(name, description, price) {
    this.name = name;
    this.description = description;
    this.price = price;
}

let servicesList = [];

$("#registerBtn").click(function() {
    let name = $("#serviceName").val();
    let description = $("#serviceDescription").val();
    let price = $("#servicePrice").val();

    $("#serviceName,  #serviceDescription, #servicePrice").css("border-color", "");

    let valid = true;

    if (name == "") {
        $("#serviceName").css("border-color", "red");
        valid = false;
    }
    if (description == "") {
        $("#serviceDescription").css("border-color", "red");
        valid = false;
    }
    if (price == "") {
        $("#servicePrice").css("border-color", "red");
        valid = false;
    }

    if (valid) {
        let newService = new Service(name, description, price);
        servicesList.push(newService);

        localStorage.setItem("servicesList", JSON.stringify(servicesList));

        $("#serviceName").val("");
        $("#serviceDescription").val("");
        $("#servicePrice").val("");
        $("#serviceName, #serviceDescription, #servicePrice").css("border-color", "");
    }
});

$("#cancelBtn").click(function() {
    $("#serviceName").val("");
    $("#serviceDescription").val("");
    $("#servicePrice").val("");
    $("#serviceName, #serviceDescription, #servicePrice").css("border-color", "");
});

let saved = localStorage.getItem("servicesList");
if (saved) {
    servicesList = JSON.parse(saved);
}