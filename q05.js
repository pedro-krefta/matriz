let arr = []
let matPilha = []

function principal(){

    for(let i = 0; i < 9; i++){
            arr.push(i+1)
        }
           console.table(arr)
    for(let i= 0; i < 3; i++){
           matPilha[i] = []
    for(let j = 0; j < 3; j++){
           matPilha[i][j] = arr.shift()
    }
  }   
    console.table(matPilha)
    
}

principal()