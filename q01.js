let matP = [], matS = [], somaMat = []

function gerarMatriz(n){
    for(let i = 0; i < n; i++){
        matP[i] = []
        matS[i] = []
        for(let j = 0; j < n; j++){
           
            if(i === j){
                matP[i][j] = 7
            }else{
                matP[i][j] = 0
            }

           
            if( i+ j === n - 1){
                matS[i][j] = 5
            }
            else{
                matS[i][j] = 0
            }
            
        }
    }
}

function somarMatriz(n){
    for(let i = 0; i < n; i++){
        somaMat[i] = []

        for(let j = 0; j < n; j++){
            somaMat[i][j] = matP[i][j] + matS[i][j]
        }
    }
}

function principal(){
    let n = 7 

    gerarMatriz(n)
    somarMatriz(n)

    console.table(matP)
    console.table(matS)
    console.table(somaMat)
}

principal()