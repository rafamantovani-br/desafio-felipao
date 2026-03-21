let nomedoHeroi = " Mantinho "
let quantidadeXP = 9000
let nivelDoHeroi = ""

if (quantidadeXP <= 1000) {
nivelDoHeroi = "Ferro"
    }else if (quantidadeXP >= 1001 && quantidadeXP < 2000) {
    nivelDoHeroi = "Bronze" 
    }else if (quantidadeXP >= 2001 && quantidadeXP < 3000) {
        nivelDoHeroi = "Prata"
    }else if (quantidadeXP >= 3001 && quantidadeXP < 4000) {
        nivelDoHeroi = "Ouro" 
    }else if (quantidadeXP >= 4001 && quantidadeXP < 5000) {
        nivelDoHeroi = "Platina"
    }else if (quantidadeXP >= 5001 && quantidadeXP < 6000) {
        nivelDoHeroi = "Diamante"
    }else if (quantidadeXP >= 6001 && quantidadeXP < 7000) {
        nivelDoHeroi = "Ascendente"
    }else if (quantidadeXP >= 7001 && quantidadeXP < 8000) {
        nivelDoHeroi = "Imortal"
}else {
        nivelDoHeroi = "Radiante"
    }
    console.log("O herói da programação cujo nome é " + nomedoHeroi  +  "está no nível " + nivelDoHeroi)


        


