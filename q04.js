let arr = []
let arrPilha = []

function principal(){
    console.log('array original')
    console.log(arr)
    console.log('-----------------------')

    for(let i = 0; i < 5; i++){
            arr.push(i+1)
        }
        console.log('array depois de colocado os numeros')
        console.log(arr)
        console.log('----------------------------')
        
        for(let i = 0; i < 5; i++){
            arr.shift()
            console.log('arr sendo construido' , arr)
        }
}
principal()