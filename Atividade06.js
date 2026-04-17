// Declarar Variáveis
let valorCompra = 200.0;
let isVip = true;
let MinimoDesconto;

// Título 
document.write("<br>--- Verificador de Desconto ---");

// Condicional
// Regra: Compra >= 150 E ser VIP
if (valorCompra >= 150 && isVip == true) 
{
    MinimoDesconto = valorCompra * 0.8;
    document.write("<br>Desconto aplicado! Valor a pagar: R$ " + MinimoDesconto);
}

// Se não cumprir os requisitos
else 
{
    document.write("Sem desconto. Valor a pagar: R$ " + valorCompra);
}
