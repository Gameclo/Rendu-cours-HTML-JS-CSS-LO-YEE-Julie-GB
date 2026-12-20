/*Exo*/
/*
console.log('Hello world !')

let nom = "Julie"

console.log(nom)

let age = 19

console.log('je me nome', (nom) ,'et j ai', (age) ,'ans')

let n1 = 2 
let n2 = 3

console.log( n1 + n2 )
console.log( n1 - n2 )
console.log( n1 / n2 )

let porte = true

if (porte){
    console.log("La porte est ouverte")
} else {
    console.log("La porte est fermé")
}

prompt('Donne ton age')

let box = 1234

let codeEcrit = prompt("Donne un code à quatre chiffres")

if (box == codeEcrit){
    console.log("Code bon")
} else {
    console.log("code incorecte")
} 


function sayHello() {
    console.log("Hello world");
}

sayHello();


function sayHello(name) {
    console.log("bonjour " + name);
    
}

sayHello("Loris");


function addition(a , b) {
    console.log(a + b);
};

function calcule(a,b,c) {
    let result; 

    if (c === "+"){
        result = a + b;
    } else if (c === "-"){
        result = a - b;
    } else {
        console.log("operation inconnue : " + c);
        return; 
    }
console.log(a + "" + c + "" + b + "=" + result);
return result;
}


calcule(10,10,"-");

for(let i = 1 ;i < 6 ; i++){
    console.log(i)
}

let a = prompt("dit un mot")


for(let i = 1 ;i < 6 ; i++){
    console.log(a)
}


function machine(x, y, w) {
    let xdistribu = 0;
    let c = 0;
    let prix = 1.45;

    for (let i = 0; i < x; i++) {
        
        if (y < 60 || w < 8) {
            break;
        }

        y -= 60;
        w -= 8;
       
        xdistribu++;

        c += prix;

        console.log("Café distribué !");
        console.log("Prix du café :", prix, "€");

        prix++;

        console.log(
            "Eau restante :", y, "ml",
            "Café restant :", w, "g",
            "Argent gagné :", c, "€"
        );
    }

    let xnondistribu = x - xdistribu;

    console.log("Nombre de cafés distribués :", xdistribu);
    console.log("Clients non servis :", xnondistribu);
    console.log("Eau restante :", y, "ml");
    console.log("Café moulu restant :", w, "g");
    console.log("Argent gagné :", c, "€");
}

machine(2, 120, 120);

let couleurs = ['bleu','vert','jaune']

couleurs.forEach(function(couleur){
    console.log(couleur)
})

couleurs.push("orange");

console.log(couleurs);

couleurs.shift(2);

console.log(couleurs)


let pommes = ['rouge','jaune','jaune','vert','rouge','vert','vert','rouge','rouge','jaune']

let rouge = 0;
let jaune = 0;
let vert = 0;

pommes.forEach(function(pomme) {

    if (pomme == "rouge") {
        rouge++;
    }

    if (pomme == "vert") {
        vert++;
    }

    if (pomme == "jaune") {
        jaune++;
    }

});

console.log("Nombre de pommes rouges :", rouge,"Verts :", vert,"et jaunes :", jaune);


let personne = { nom: 'lois', age: 19 , sentMsg: false,}

console.log(personne)




let students = [
    {nom: 'léa', age: 18, sentMsg: false},
    {nom: 'Adriano', age: 17, sentMsg: false},
    {nom: 'Thibaut', age: 18, sentMsg: false},
];


students.forEach(function(student){
    if(student.age >= 18){
        student.sentMsg = true;
    } else {console.log("Tous les messages ont été envoyés, sauf aux personnes mineures suivantes :" + student.nom)}

});
________________________________________Partie interaction et animation_____________________________________________*/

/*Exo*/
/*let titleElement = document.getElementById("title")

let combatant1 = {nom: Lion , precision: 0.75, attaque: groc ,pv: 50, degat:10}

let combatant2 = {nom: Lion , precision: 0.75, attaque: groc, pv: 50, degat:5}

precision.function(){
    let hasard = Math.random();
        console.log("Précision : " + hasard);

        return hasard < precision         
}

attaque.function


let titleElement = document.getElementById("title");
titleElement.innerHTML = "Bonjour0";

function changerImage() {
    imageTitre.src = "img/souris2.jpg";
};

let titleElement = document.getElementById("insert");*/

//______________________________________________Jeu Combats___________________________________________________
 
//combatants
let combatant1 = {
    nom: 'Achil',
    point_de_vie: 50,
    attaque: 'tranché',
    degats: 5,
    precision: 0.60
};

let combatant2 = {
    nom: 'Lion',
    point_de_vie: 50,
    attaque: 'morsure',
    degats: 10,
    precision: 0.75
};

// Fonction pour vérifier la précision
function precision(a) {
    let hasard = Math.random();
    console.log("Précision : " + hasard);

    return hasard < a.precision;
}

// Fonction pour attaquer
function attaquer(a, b) {
    console.log(a.nom, "attaque", b.nom, "avec", a.attaque);

    if (precision(a)) {
        b.point_de_vie -= a.degats;

        console.log("Touché ! " + b.nom + " perd " + a.degats + " PV");
        console.log("PV restants : " + b.point_de_vie);
    } else {
        console.log("L'attaque a échoué !");
    }
}

// ----Début du combat----
console.log("Début du combat !");

while (combatant1.point_de_vie > 0 && combatant2.point_de_vie > 0) {

    attaquer(combatant1, combatant2);

    if (combatant2.point_de_vie <= 0) {
        break;
    }

    attaquer(combatant2, combatant1);
}

// ----Fin du combat----
console.log("Fin du combat !");

if (combatant1.point_de_vie <= 0) {
    console.log(combatant2.nom + " a gagné !");
} else {
    console.log(combatant1.nom + " a gagné !");
}


//_________________________________________partie Js pour le site_____________________________________________
//---------------------mode jour/nuit---------------------

/*Mode jour nuit*/
let bouton = document.getElementById("theme");
let texte = document.getElementById("text");


bouton.addEventListener("click", function() {

    /*theme*/
    document.body.classList.toggle("nuit");

    /*text*/
    if (document.body.classList.contains("nuit")) {
        texte.textContent = "Nuit";
    } else {
        texte.textContent = "Jour";
    }

});

//---------------------bare menu------------------------

const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

/*partie pour ouvrir le menu*/
burger.addEventListener("click", function() {
    menu.classList.toggle("open");

});

/*partie pour fermée le menu*/
burger_close.addEventListener("click", function() {
    menu.classList.toggle("open");

});


