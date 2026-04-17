// 1. variáveis
let valor_conta = 80;
let gorjeta = valor_conta * 0.10;
let total_final = valor_conta + gorjeta;

// 2. Exibição dos resultados na tela
document.write("<h2>Atividade 04<h2>")
document.write("<br>Subtotal: R$ " + valor_conta.toFixed(2));
document.write("<br>Gorjeta (10%): R$ " + gorjeta.toFixed(2));
document.write("<br>Total a pagar: R$ " + total_final.toFixed(2));