
console.log("REDLINE DETAILING este pornit!");

const form = document.querySelector("#booking-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#client-name").value;
    const car = document.querySelector("#car-model").value;
    const service = document.querySelector("#service-choice").value;

    const phone = "40764964266";

    const message =
        `Salut! Numele meu este ${name}. ` +
        `Mașina mea este ${car}. ` +
        `Doresc serviciul: ${service}.`;

    const url =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

});
