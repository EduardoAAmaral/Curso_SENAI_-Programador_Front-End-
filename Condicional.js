//Declarar Váriaveis
let Nota = 40;
let presenca = 50;

document.write("<br><h2>Verificador de Aprovação<h2>")


//condicional
//Regra: Nota (maior ou igual) >= 70 E presença (maior ou igual) >= 75

if (Nota >= 70 && presenca >= 75) 
    {
        document.write("Aluno Aprovado")
    }

//Se não for nenhum dos dois "é"
else
    {
        document.write("Reprovado")
    }