document.addEventListener('DOMContentLoaded',function(){
    document.getElementById('form-sorteador').addEventListener('submit', function(evento){
        evento.preventDefault();//previne que o carregamento da pagina não aconteçaS
        let numeroMaximo = document.getElementById('numero-maximo').value;
        //como estamos correndo o risco desse numero chegar para nos como uma string, faremos a conversão dele para um número inteiro
        numeroMaximo = parseInt(numeroMaximo);

        let numeroAleatorio = Math.random()*numeroMaximo;
        numeroAleatorio = Math.floor(numeroAleatorio + 1);

        document.getElementById('resultado-valor').innerText = numeroAleatorio;
        document.querySelector('.resultado').style.display = 'block';
        //este querysector que digitamos é para que quando o usuario pressionar o botão de "sortear" o display que está none no less vai passar  a  ser block e 
        //com isso mostra o número sorteado;
        
    })
})