// Exercice 1

// const list = [11, 34, 22, 76, 31, 12, 29]
// function indexTableau(list){
//     let newList1 = []
//     let newList2 = []
//     for (let i=0; i<list.length;i++){
//         if (list[i] % 2 == 0){
//             newList1.push(list[i])
//         }
//         else 
//             newList2.push(list[i])
//     }
//     console.log("Indices pairs",newList1)
//     console.log("Indices impairs",newList2)

// }
// console.log(indexTableau(list))

//Exercice 2

// const voiture1 = { 
// marque: "Renault", 
// modele: "Clio", 
// prix: 13000 
// }; 
// const voiture2 = { 
// marque: "Renault", 
// modele: "Megane", 
// prix: 18000
// }

// function compVoitures(voitureA,voitureB){
//     if (voitureA.prix > voitureB.prix){
//         console.log("La voiture la plus chère est : ", voitureA.marque, voitureA.modele) 
//     }
//     else if (voitureA.prix < voitureB.prix){
//         console.log("Le voiture la plus chère est :", voitureB.marque, voitureB.modele) 
//     }
// }
// console.log(compVoitures(voiture1,voiture2))

// Exercice 3

// const tableau50 = [ 
// 523, 12, 87, 432, 234, 91, 678, 45, 234, 12, 
// 876, 34, 210, 56, 789, 123, 345, 987, 54, 321, 
// 432, 210, 654, 76, 89, 12, 98, 765, 234, 567, 
// 890, 12, 345, 678, 901, 234, 567, 123, 876, 543, 
// 12, 345, 678, 234, 567, 89, 90, 123, 456, 789 
// ];

// function plusGrandNombre(tableau){
//     let max = tableau[0]
//     for (i=0; i<tableau.length; i++){
//         if (tableau[i]>max){
//             max = tableau[i]
//         }
//     }
//     console.log("Le plus grand nombre du tablea est :",max)
// }

// console.log(plusGrandNombre(tableau50))

// Exercice 4

// function multiple6(tableau){
//     let newTableau = []
//     for (i=0;i<tableau.length;i++){
//         if (tableau[i] % 6 == 0) {
//             newTableau.push(tableau[i])
//         }
//     } console.log(newTableau)
// }
// console.log(multiple6(tableau50))

// Exercice 5

// function multiples(tab, n){
//     let newTab = []
//     for (i=0;i<tab.length;i++){
//         if (tab[i] % n == 0) {
//             newTab.push(tab[i])
//         }
//     } console.log(newTab)
// }
// console.log(multiples(tableau50,5))

// Exercice 6

const phrase1 = "Bonjour à tous, et bon courage"
function blurVoyelles(phrase){
    let resultat = [];
    let k = ["a","e","i","o","u","y"];
    for (let i=0;i<phrase.length;i++){  
        if (k.includes(phrase[i])){
            resultat += "*";
        }
        else 
            resultat += phrase[i];
    }
    console.log(resultat)
}
console.log(blurVoyelles(phrase1))