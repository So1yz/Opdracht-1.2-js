const winkelmandje = ["Chips", "Bananen", "Whiskey", "Aardappelen", "bonen"];
let Aantal = winkelmandje.length;
document.getElementById("Opdracht1").innerHTML = "Aantal items in winkelmandje: " + Aantal;

document.getElementById("Opdracht2").innerHTML = winkelmandje.join(',<br>'); 

document.getElementById("Opdracht3").innerHTML = "het vierde product is:" + winkelmandje[3];

winkelmandje[2] = "bier"; 
document.getElementById("Opdracht4").innerHTML = "Whiskey is vervangen door bier:<br>" + winkelmandje.join(", <br>");

function addproducts() {
    const nieuwProduct = prompt("Welk product wil je toevoegen?");
    winkelmandje.push(nieuwProduct);
    document.getElementById("Opdracht5").innerHTML = winkelmandje;
}

if (winkelmandje.length > 1) {
    document.getElementById("Opdracht6").innerHTML = winkelmandje.join(", <br>");
} else {
    document.getElementById("Opdracht6").innerHTML = "U heeft niet genoeg producten om te tonen.";
}
  

document.getElementById("Opdracht7").innerHTML = "";
if (winkelmandje[4] === "drop") {
    document.getElementById("Opdracht7").innerHTML = winkelmandje.join(", <br>");
} else {
    document.getElementById("Opdracht7").innerHTML = "U heeft geen drop";
}

document.getElementById("Opdracht9").innerHTML =
    "Oude winkelmand: " + winkelmandje.join(", ");
    const nieuwMandje = [...winkelmandje];
    nieuwMandje.splice(0, 2);
    document.getElementById("nieuwewinkelmand").innerHTML =
    "Nieuwe winkelmand (zonder de eerste twee producten): " + nieuwMandje.join(", ");

const gesorteerdMandje = [...winkelmandje].sort();
document.getElementById("Opdracht10").innerHTML = "Gesorteerde winkelmand: " + gesorteerdMandje.join(", ");

let output = "";

for (let i = 0; i < winkelmandje.length; i++) {
    output += winkelmandje[i] + "<br>";
}

document.getElementById("Opdracht8").innerHTML = output;



    
