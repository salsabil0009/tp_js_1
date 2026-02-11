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

const voiture1 = { 
marque: "Renault", 
modele: "Clio", 
prix: 13000 
}; 
const voiture2 = { 
marque: "Renault", 
modele: "Megane", 
prix: 18000
}

function compVoitures(voitureA,voitureB){
    if (voitureA.prix > voitureB.prix){
        console.log("La voiture la plus chère est : ", voitureA.marque, voitureA.modele) 
    }
    else if (voitureA.prix < voitureB.prix){
        console.log("Le voiture la plus chère est :", voitureB.marque, voitureB.modele) 
    }
}
console.log(compVoitures(voiture1,voiture2))