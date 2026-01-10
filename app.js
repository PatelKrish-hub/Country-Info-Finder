 // API = https://restcountries.com/v3.1/name/{country}

const inputEl = document.getElementById("input");
const btnEl = document.getElementById("btn");
const countryNameEl = document.getElementById("countryName");
const capitalEl = document.getElementById("capital");
const populationEl = document.getElementById("population");
const regionEl = document.getElementById("region");
const errorEl = document.getElementById("error");
const allEl = document.getElementById("all");

const API_URL = "https://restcountries.com/v2/name/";


async function getInfo() {

    errorEl.textContent = "";
    countryNameEl.textContent = "Loading...";
    capitalEl.textContent = "";
    populationEl.textContent = "";
    regionEl.textContent = "";

    let country = inputEl.value.trim();

    if (country === "") {
        errorEl.textContent = "Please Enter Country Name!!";
        countryNameEl.textContent = "Sorry!";
        return;
    }

    try {

        const response = await fetch(API_URL + country);

        if (!response.ok) {
            throw new Error("Country Not Found!");
        }

        const data = await response.json();
        const c = data[0];

        countryNameEl.textContent = "Country: " + c.name;

        capitalEl.textContent = "Capital: " + c.capital;

        populationEl.textContent = "Population: " + c.population;

        regionEl.textContent = "Region: " + c.region;

    } catch (error) {
        errorEl.textContent = "Failed To Load Country!!";
        countryNameEl.textContent = "";
        capitalEl.textContent = "";
        populationEl.textContent = "";
        regionEl.textContent = "";
    }
};


btnEl.addEventListener('click', getInfo);
