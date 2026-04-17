document.write("<br>Atividade 07")
//------------------------------------------------------------------------------------------------------
document.write("<br><br>Questão 01")
let num1 = prompt("Digite o primeiro número (Questão 01):")
let num2 = prompt("Digite o segundo número: (Questão 01")


document.write("<br>A soma da atividade 01 é: " + (+num1 + +num2));

//----------------------------------------------------------------------------------------------------------
document.write("<br><br>Questão 02");

//Entrada do usuário
let celsius = prompt("Digite a temperatura em Celsius(Questão 02): ");
//Cálculo da conversão
fahrenheit = (celsius * 9/5) + 32
//Saída do resultado
document.write("<br>A temperatura em Fahrenheit é:" + fahrenheit )

//--------------------------------------------------------------------------------------------------------------
document.write("<br><br>Questão 03")

//Solicita o raio ao usuário
let raio = prompt("Digite o raio do círculo(Questão 03): ")
//Define o valor de pi
pi = 3.14159
//Calcula a área
area = pi * (raio ** 2)

//Exibe o resultado
document.write("<br>A área do círculo é: " + area)
//--------------------------------------------------------------------------------------------------------------------
document.write("<br><br>Questão 04")

// Solicita os dados ao usuário (usando prompt para navegadores)
let precoOriginal = prompt("Digite o preço original do produto(Questão 04):");
let porcentagemDesconto = prompt("Digite a porcentagem de descontoQuestão 04:");

// Calcula o preço final
let valorDesconto = precoOriginal * (porcentagemDesconto / 100);
let precoFinal = precoOriginal - valorDesconto;

// Exibe o resultado
document.write("<br>O preço com desconto é: " + precoFinal);
//------------------------------------------------------------------------------------------------------------------
document.write("<br>Nível 02 de dificuldade")
document.write("<br><br>Questão 01")

// Solicita o número ao usuário
let numero = prompt("Digite um número inteiro: (Questão 01 N2)")

// Verifica se o resto da divisão por 2 é zero
if (numero % 2 === 0) 
    {
    document.write ("<br>O número é par.");
} 
else {
    document.write ("<br>O número  é ímpar.");
}
//--------------------------------------------------------------------------------------------------------------------------
document.write("<br><br>Questão 02")


// Pedindo os números ao usuário
let num01 = prompt("Digite o promeiro número (Questão 02 N2):")
let num02 = prompt("Digite o segundo número (Questão 02 N2):")

// Verificando qual é o maior
if (num01 > num02) 
    {
        document.write("<br>O maior número da ativida 02 é: " + num01)
    }
    
else (num2 > num1) 
    {document.write("<br>O maior número da ativida 02 é: " + num02)}
//-------------------------------------------------------------------------------------------------------------------------------
document.write("<br><br>Questão 03")

let num001 = Number(prompt("Digite o primeiro número (Questão 03 N2) :"));
let num002 = Number(prompt("Digite o segundo número (Questão 03 N2):"));
let num003 = Number(prompt("Digite o terceiro número (Questão 03 N2):"));

// Encontrando o maior número
let maior = Math.max(num001, num002, num003);

// Exibindo o resultado
document.write("<br>O maior número da atividade 03 é: " + maior);
//---------------------------------------------------------------------
document.write("<br><br>Questão 4. Calculadora Simples")

let n1 = Number(prompt("Digite o primeiro número (Questão 04 N2):"));
let n2 = Number(prompt("Digite o segundo número (Questão 04 N2):"));
let operador = prompt("Digite o operador (+, -, *, /) (Questão 04 N2):");
let resultado;

if (operador === "+") 
        {resultado = n1 + n2;}
else if (operador === "-") 
        {resultado = n1 - n2;} 
else if (operador === "*")
        {resultado = n1 * n2;} 
else if (operador === "/") 
        {resultado = n1 / n2;}
else {resultado = "Operador inválido";
}

//
document.write("<br>O resultado de " + n1 + " " + operador + " " + n2 + " é: " + resultado);
//--------------------------------------------------------------------------
document.write("<br><br>Questão 05");

// idade
let idade = Number(prompt("Digite sua idade: (Questão 05 N2"));

// condição
if (idade >= 18) {
    document.write("<br>Idade: " + idade + " - Você é maior de idade.");
} else {
    document.write("<br>Idade: " + idade + " - Você é menor de idade.");
}
//----------------------------------------------------------------------------
document.write("<br><br>Questão 06");


// Leitura dos dados (usando prompt para o navegador)
let lado1 = prompt("Digite o comprimento do lado 1:(Questão 06 N2");
let lado2 = prompt("Digite o comprimento do lado 2:(Questão 06 N2");
let lado3 = prompt("Digite o comprimento do lado 3:(Questão 06 N2");

// Lógica de classificação
if (lado1 === lado2 && lado2 === lado3) 
    {document.write("<br>O triângulo é equilátero.");}
else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) 
    {document.write("<br>O triângulo é isósceles.");} 
else 
    {document.write("<br>O triângulo é escaleno.");}

//-----------------------------------------------------------------+
document.write("<br><br>Questão 07");

// Leitura da nota
let nota = Number(prompt("Digite a nota final: (Questão 07 N2)"));

// Condição: Aprovado se nota >= 6
if (nota >= 6) {
    document.write("<br>Nota: " + nota + " - O aluno está aprovado.");
} else {
    document.write("<br>Nota: " + nota + " - O aluno está reprovado.");
}
//---------------------------------------------------------------
document.write("<br><br>Questão 08");

// Definindo a senha padrão (você pode mudar para o que quiser)
let senhaCorreta = "EDUARDO";

// Solicitando a senha ao usuário
let senhaDigitada = prompt("Digite a senha: (Questão 08 N2)");

// Verificação
if (senhaDigitada === senhaCorreta) {
    document.write("<br>Acesso Permitido.");
} else {
    document.write("<br>Acesso Negado.");
}
//-------------------------------------------------------------------
document.write("<br><br>Questão 09");

// Leitura da idade
let idadeNadador = Number(prompt("Digite a idade do nadador: (Questão 09 N2)"));

// Classificação por faixas
if (idadeNadador <= 10) {
    document.write("<br>Idade: " + idadeNadador + " - Categoria: Infantil");
} else if (idadeNadador >= 11 && idadeNadador <= 17) {
    document.write("<br>Idade: " + idadeNadador + " - Categoria: Juvenil");
} else {
    document.write("<br>Idade: " + idadeNadador + " - Categoria: Adulto");
}
//---------------------------------------------------------------------------
document.write("<br><br> Questão 10");

// Leitura dos dados
let peso = Number(prompt("Digite seu peso em kg: (Questão 10 N2)"));
let altura = Number(prompt("Digite sua altura em metros (ex: 1.75): (Questão 10 N2)"));

// Cálculo do IMC
let imc = peso / (altura * altura);

// Exibição do IMC com 1 casa decimal
document.write("<br>Seu IMC é: " + imc.toFixed(1));

// Classificação
if (imc < 18.5) {
    document.write("<br>Classificação: Abaixo do peso");
} else if (imc >= 18.5 && imc < 25) {
    document.write("<br>Classificação: Peso normal");
} else if (imc >= 25 && imc < 30) {
    document.write("<br>Classificação: Sobrepeso");
} else {
    document.write("<br>Classificação: Obesidade");
}
//--------------------------------------------------------------------------
document.write("<br><br>Questão 11");

// Leitura dos números
let n0001 = Number(prompt("Digite o primeiro número: (Questão 11 N2)"));
let n0002 = Number(prompt("Digite o segundo número: (Questão 11 N2)"));

// Verificação do meme
if (n0001 === 6 && n0002 === 7) {
    document.write("<br>Six... Seven...🕺");
} else {
    let soma = n0001 + n0002;
    document.write("<br>A soma de " + n0001 + " + " + n0002 + " é: " + soma);
}


