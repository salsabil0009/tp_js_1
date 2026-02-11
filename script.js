// Exercice 1

const list = [11, 34, 22, 76, 31, 12, 29]
function indexTableau(list){
    let newList1 = []
    let newList2 = []
    for (let i=0; i<list.length;i++){
        if (list[i] % 2 == 0){
            newList1.push(list[i])
        }
        else 
            newList2.push(list[i])
    }
    console.log("Indices pairs",newList1)
    console.log("Indices impairs",newList2)

}
console.log(indexTableau(list))