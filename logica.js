//declarar vaiáveis
let idade = 27;
let nome_sobrenome = "Eduardo Almeida";
let n1 = 10;
let n2 = 5; 

//Declarar constantes
const cpf = "028.158.295-55";

//Saída de dados do console
console.log("Olá, mundo");

// Alert quebra de linha é /n
alert("mensagem 1/n")
document.write("mensagem2<br>")
document.write("Bem-vindo," + nome_sobrenome);
document.write ("<br> Sua idade é: " + idade)

//Alterar valçor variável
idade = 28
document.write("<br> Sua idade é: " + idade);
//cpf = 028.158.295-55
document.write("<br>" + cpf)

//Operadores Aritméticos (Matemáticos)
// + soma | - sub | * mult | / div | % rest. div

document.write("<br><br> --- Matemática --- <br>")
document.write("1+1 <br>");
document.write(1+1);
document.write("<br> Soma:" + (n1 + n2))
document.write("<br> Divisão:" + (n1 / n2))
document.write("<br> Multiplicação:" + (n1 * n2))
document.write("<br> Subtração:" + (n1 - n2))
document.write("<br> Rest. Div:" + (n1 % n2))
