let mat = []
let mat2 = []

function gerarAleatorio(min,max){
    return Math.floor(Math.random() * (max - min + 1) + min)

}


function iniciarMatriz1(){
    let max = 1 , min = 20
    let somaP = 0
    let somaI = 0
    for(i = 0; i < 7; i++){
        mat[i] = []
    for(j = 0; j < 7; j++){
        mat[i][j] = gerarAleatorio(min,max)
        if(mat[i][j] % 2 === 0){
            somaP += mat[i][j]
        }else(mat[i][j] % 2 === 1)
            somaI += mat[i][j]
        }
     }
     console.table(mat)
    console.log(somaI)
    console.log(somaP)
  }
    


iniciarMatriz1()