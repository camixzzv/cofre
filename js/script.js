let max = 50;
let min = 1;
const segredo = Math.floor(Math.random() * (max - min + 1)) + min;
let tentativas = 7;

let botao = document.getElementById("abrir");
botao.addEventListener("click", function() {

  if (tentativas>0) {
    let numero = document.getElementById("numero").value;
    let mensagem = document.getElementById("mensagem");
    if (numero.length === 0) {
    mensagem.textContent = "informe um número para começar";
    }
    else if (numero < min) {
      mensagem.textContent = "A sua tentativa tem que ser maior que "+min;
    }
    else if (numero > max) {
      mensagem.textContent = "A sua tentativa tem que ser menor que "+max;
    }
    else if (numero < segredo) {
      mensagem.textContent = "A senha é maior";
    }
    else if (numero > segredo) {
      mensagem.textContent = "A senha é menor";
    }
    else if (numero == segredo) {
      mensagem.textContent = "ok";
      let aviso = document.getElementById("overlay");
      aviso.style.visibility = "visible";
      let texto = document.getElementById("numero-tentativas");
      texto.textContent = 7+1-tentativas;
      let cofre = document.getElementById("cofre");
       cofre.src = './img/aberto.png';
    }

     

    tentativas = tentativas-1;
    if (tentativas <= 2) {
      mensagem.textContent += " FALTAM APENAS "+tentativas+"!!!";
    }
    
  }
  else {
    mensagem.textContent = "acabou!";
  }
    let tent = document.getElementById("tentativas");
    tent.textContent = tentativas;



});

let click = document.getElementById("jogar");
click.addEventListener("click", function() {
location.reload();
});
