let html = ``;
let container = document.getElementById('countries');

async function loadCountries() {
    const url = "package.json";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const countries = await response.json();

        countries.forEach(country => {

            const capital = country.capital ? country.capital[0] : 'N/A';

            html += `
            <div class="country-card">
                <div class="flag-wrapper">
                    <img src="${country.flags.png}" alt="Flag of ${country.name.common}">
                </div>
                <div class="country-info">
                    <h2>${country.translations?.ces?.common || country.name.common}</h2>
                    <p><strong>Population:</strong> ${country.population.toLocaleString('en-US')}</p>
                    <p><strong>Region:</strong> ${country.region}</p>
                    <p><strong>Capital:</strong> ${capital}</p>
                </div>
            </div>
        `;
        });

        container.innerHTML = html;

        console.log(countries);
    } catch (error) {
        console.error(error.message);
    }
}

loadCountries();
