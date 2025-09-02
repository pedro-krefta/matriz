let mat = []


function gerarAleatorio(min,max){
    return Math.floor(Math.random() * (max - min + 1) + min)

}


function iniciarMatriz1(){
    let max = 1 , min = 50
    let soma = 0 
    for(i = 0; i < 7; i++){
        mat[i] = []
    for(j = 0; j < 7; j++){
        mat[i][j] = gerarAleatorio(min,max)
        if(j % 2 === 1){
            soma += mat[i][j]
        
        }
     }
     console.table(mat)
     console.log(soma)
   }
 }
    


iniciarMatriz1()