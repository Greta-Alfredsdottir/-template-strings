/* Opgave 1*/


// din kode her
const myName ="Greta";
const myYears = 30;
const besked =  `Hej<h2> ${myName}</h2> du har nu arbejdet i vores virksomhed i ${myYears} år.`
document.getElementById("message").innerHTML = besked


 

/* Opgave 2*/

const produktListeElement = document.getElementById('produktListe')
 const myData=[
            { "navn": "T-shirt",
            "beskrivelse": "En t-shirt lavet af bomuld",
            "pris": 99 },
            { "navn": "Jeans",
            "beskrivelse": "Blå denim jeans med straight fit",
            "pris": 299
            },
            { "navn": "Hættetrøje",
            "beskrivelse": "En grå hættetrøje med lynlås",
            "pris": 199 }
            ]      
       
let templateString = ''
myData.forEach((produkt) => (
 templateString += `<article class="produkt">
            <h2>${produkt.navn}</h2>
            <p>${produkt.beskrivelse}</p>
            <p>Pris: ${produkt.pris} kr.</p>
        </article>`

))
produktListeElement.innerHTML = templateString
console.log('templateString', templateString)
        


/* Opgave 3 - skriv videre på koden her: */

// array med person data
const myPersons = [];


// find form elementer
const myForm = document.getElementById('formular');
const submitButton = document.getElementById('indsend-knap');
const personList = document.getElementById('person-liste');


/* push resultatet fra formen ind på myPersons.
        vi ved der er 2 elementer derfor direkte adressering ved hjælp af []
        */
        myPersons.push({
        navn: myFormFelter[0].value,
        alder: myFormFelter[1].value,
        });
        
        // Sorter listen efter alder og vis den på siden
        const sorteretMyPersons = sorterEfterAlder(myPersons);
        showList(sorteretMyPersons);
        
        // view code
        function showList(sorteretMyPersons) {
        let html = '';
        sorteretMyPersons.map((person) => {
        // html template.
        html += `<li>${person.navn} er ${person.alder} år gammel.</li>`;
        });
        personList.innerHTML = html;
        }

        // Funktion til at sortere listen efter alder
        function sorterEfterAlder(myPersons) {
        return myPersons.sort((a, b) => a.alder - b.alder);
        }
        document.getElementById("assignmentArea").innerHTML = besked
        