
console.log("Skript funguje!");
const test = Number(prompt("Zadej počet bodů z testu (0-100):"));
const project = Number(prompt("Zadej počet bodů z projektu (0-100):"));


if (test > 100 || project > 100 || test < 0 || project < 0 || !(Number.isNaN(test)) || !(Number.isNaN(project))) {
    const total = (test * 7 + project * 3);
    console.log("Celkové skóre je: " + total);
    console.log("Neplatný počet bodů!");
    const average = total / 10;
    console.log("Průměrná známka je: " + average);
    if (average >= 90) {
    console.log("Výborně (1)")
}
else if (average >= 75) {
    console.log("Chvalitebně (2)")
} else if (average >= 60) {
    console.log("Dobře (3)")
} else if (average >= 50) {
    console.log("Dostatečně (4)")
} else {
    console.log("Nedostatečně (5)")
}
}
/*
const ticketType = prompt("Zadej typ jízdenky (30min, 90min, 24hod):");
let ticketPrice = 0;
switch (ticketType) {
    case "30min": ticketPrice = 30; break;
    case "90min": ticketPrice = 40; break;
    case "24hod": ticketPrice = 120; break;
    default: console.log("Neznámý typ jízdenky!")
}
console.log("Cena jízdenky je: " + ticketPrice + " Kč");
if (ticketPrice > 0) {
    const age = Number(prompt("Zadej věk cestujícího:"));
    if (age <= 15) {
        ticketPrice = 0;
    }
}
console.log("Typ jizdenky: " + ticketType + ", cena: " + ticketPrice + " Kč");

*/

/*
console.log("Script is running!");

const basePrice = prompt("Zadej cenu bez DPH:");
const vatRate = 21;

const finalPrice = Number(basePrice) + Number(vatRate);
console.log("Cena s DPH:", finalPrice);

const extraItems = prompt("Kolik dárkových poukazů chceš přidat? (0 = žádný):");

if (extraItems === "0") {
    console.log("Objednávka bez dárkových poukazů.");
} else if (extraItems === "") {
    console.log("Nebyl zadán žádný počet poukazů.");
} else {
    console.log("Počet dárkových poukazů:", extraItems);
}
    */
/*
let balance = 5000;
const amount = Number(prompt("Kolik vybrat"));
if (Number.isNaN(amount) || amount <= 0) {
    console.log("Neplatná částka!");
}
else if (amount % 200 !== 0) {
    console.log("Částka musí být násobkem 200!");
}else if (amount > balance) {
    console.log("Nedostatečný zůstatek!");
}
if (!(Number.isNaN(amount) || amount <= 0) && !(amount > balance) && amount % 200 === 0) {
    balance -= amount;
    console.log("Výběr proběhl úspěšně. Zůstatek: " + balance);
}
*/
