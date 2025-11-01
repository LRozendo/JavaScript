/* Até agora, todos os códigos que progamamos são do tipo sequêncial, mas existe um outro tipo que são os condicionais. Normalmente todas 
 as linhas de código são consideradas como uma sequência de um roiteiro, mas podemos adicionar uma condição para criar uma pifurcação do código dependendo do valor boleano final. Atualmente, existem alguns tipos de condições, são elas: 



 Condição simples - Avaliam apenas uma expressão booleana (verdadeira ou falsa).
 
 if (condição) { código a ser executado se a condição for verdadeira }


 if (condição) { código a ser executado se a condição for verdadeira } else { código a ser executado se a condição for falsa }


 Condição Composta - Combinam duas ou mais condições usando operadores lógicos (&& - e, || - ou, ! - não).

 if (hora >= 9 && hora <= 17 && diaDaSemana !== "Sábado" && diaDaSemana !== "Domingo") {
    console.log("A loja está aberta.");
 }
 

 Condição Aninhada - Uma condição pode conter outras condições dentro de si, criando uma hierarquia de decisões.

 if (condição1) { if (condição2) {código a ser executado se ambas as condições forem verdadeiras} else {código a ser executado se condição1 for verdadeira e condição2 for falsa} } else {código a ser executado se condição1 for falsa}


 Condições Múltiplas (Switch) - Usado quando você precisa comparar um valor com várias opções possíveis.

 switch (expressão) {
    case valor1:
        código a ser executado se a expressão for igual a valor1
        break;
    case valor2:
        código a ser executado se a expressão for igual a valor2
        break;
    default:
        código a ser executado se nenhum dos casos anteriores for verdadeiro
 }
*/