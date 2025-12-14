const planets = ["solen", "merkurius", "venus", "jorden", "mars", "jupiter", "saturnus", "uranus", "neptunus"];
//itererar igenom alla planeter med en forEach sats istället för att skapa en eventlistener för varje planet
//DOM-manipulation med HTML elmenten (bilderna på planeterna)
planets.forEach(planetId => {
    const element = document.getElementById(planetId);
    if (element) {
        element.addEventListener("click", async () => {
            try {
                let resp = await fetch('https://corsproxy.io/?https://4a6l0o1px9.execute-api.eu-north-1.amazonaws.com/bodies', {
                    method: 'GET',
                    headers: { 'x-zocom': "solaris-ngfeNG1iaq9Q2PJK" }
                });
            
            
                let data = await resp.json();

                // Letar efter planetdata i bodies-arrayen
                let planetData = data.bodies.find(p => p.name.toLowerCase() === planetId) || {};



                //Letar efter planetData.temp och utför i sådant fall koppling till tempInfo.
                let tempInfo;

                if (planetData.temp) {
                    tempInfo = `Day: ${planetData.temp.day} °C, Night: ${planetData.temp.night} °C`;
                } else {
                    tempInfo = "ingen info";
                }

                //Letar dels efter planetData.moons, och att if satsen utförs om antal månar är mer än 0
                let moonsInfo;

                if (planetData.moons && planetData.moons.length > 0) {
                    //.join gör om data till en sträng med kommatecken mellan alla månar om flera finns
                    moonsInfo = planetData.moons.join(", ");
                } else {
                    moonsInfo = "Inga månar";
                }

                // Visar infon i skapat kort
                const cardContainer = document.getElementById("planetCardContainer");
                cardContainer.innerHTML = `
                    <div class="planet-card">
                        <h2>${planetData.name || planetId}</h2>
                        <p>Typ: ${planetData.type || "N/A"}</p>
                        <p>Latinskt namn: ${planetData.latinName || "N/A"}</p>
                        <p>Rotation (jorddygn): ${planetData.rotation || "N/A"}</p>
                        <p>Omkrets: ${planetData.circumference || "N/A"} km</p>
                        <p>Temperatur: ${tempInfo}</p>
                        <p>Avstånd från Solen: ${planetData.distance || "N/A"} km</p>
                        <p>Orbitalperiod: ${planetData.orbitalPeriod || "N/A"} dygn</p>
                        <p>Beskrivning: ${planetData.desc || "Ingen data"}</p>
                        <p>Månar: ${moonsInfo}</p>
                    </div>
                `;

                //lade till en consolelog för att kolla info om API svar, att det är ett Object > array > objects. hade kunnat läggas längre upp i kod
                // console.log(data);

            } 
            catch (error) {
                console.error("Fel vid hämtning av API:", error);

                
            }
            
        });
    }
});

