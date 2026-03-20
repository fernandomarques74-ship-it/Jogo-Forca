var letrasDigitadas= [];
var palavraSecretaPorLetra = [];
var listaDinamica = [];
var tentativas = 6;
var jogoFinalizado = false;
var temas = {
    'Animais Terrestres': ['CACHORRO', 'GATO', 'LEAO', 'PASSARO', 'ELEFANTE', 'TIGRE', 'COELHO', 'PEIXE'],
    'Animais Marinhos': ['GOLFINHO', 'TUBARAO', 'POLVO', 'ESTRELA DO MAR', 'BALEIA', 'LULA', 'CAVALO MARINHO', 'PEIXE PALHAÇO', 'FOCA','PINGUIM','RAIA','TARTARUGA','CORAIS','CARANGUEIJO','PEIXE ESPADA'],
    'Planetas': ['TERRA', 'MARTE', 'JUPITER', 'SATURNO', 'URANO', 'NETUNO', 'PLUTÃO', 'VENUS'],
    'Frutas': ['MACA', 'BANANA', 'LARANJA', 'UVA', 'MORANGO', 'ABACAXI', 'MELANCIA', 'PERA','ACEROLA', 'PESSEGO','KIWI','MANGA','CAJU','JACA','TANGERINA','ABACATE','GOIABA','AMORA','MARACUJA'],
    'Esportes': ['FUTEBOL', 'TENIS', 'NATACAO', 'BASQUETE', 'VOLEI', 'CORRIDA', 'CICLISMO', 'BOXE','SURFE','PATINAÇÃO','GINASTICA','HIPISMO'],
    'Paises': ['BRASIL', 'ARGENTINA', 'JAPAO', 'FRANCA', 'ITALIA', 'ESPANHA', 'CANADA', 'AUSTRALIA','ALEMANHA','CHINA','INDIA','RUSSIA','MEXICO','EGITO','GRECIA','PORTUGAL','NORUEGA','SUECIA','TAILANDIA']
};
var temaAtual = localStorage.getItem('tema') || 'Animais Terrestres';
// cria a apalavra secreta
 var palavraSecreta = criarPalavraSecreta();

// cria uma lista com a palavra secreta separado na lista por cada letra
 palavraSecretaPorLetra = palavraSecreta.split('');

// monta a quantidade de espaços da palavra na tela
 montarPalavraNaTela(palavraSecretaPorLetra)

// define o tema selecionado no select
document.getElementById('tema-select').value = temaAtual;
 
/////////////////////////// FUNÇÕES
 function criarPalavraSecreta(){
     // gera um indice aleatório baseado no tema atual
     var indexPalavra = parseInt(Math.random() * temas[temaAtual].length );
     // passa o indice sorteado para a lista do tema atual
     var palavraSecreta = temas[temaAtual][indexPalavra];
     return palavraSecreta
}
 function montarPalavraNaTela(palavraSecreta){
     var palavraTela = document.getElementById("palavra-secreta");
      palavraTela.innerHTML = ""
     for(let i = 0; i < palavraSecreta.length; i++ ){ 
          if(listaDinamica[i] == undefined){
               if (palavraSecreta[i] === " ") {
                    listaDinamica[i] = " ";
               } else {
                    listaDinamica[i] = "&nbsp;";
               }
          } 
          
          if (palavraSecreta[i] === " ") {
               palavraTela.innerHTML += "<div class='letras espaco'>-</div>";
          } else {
               palavraTela.innerHTML += "<div class='letras'>" + listaDinamica[i] + "</div>";
          }
     }
}

 function verificaLetraEscolhida(letra){
      if(jogoFinalizado) return;
      if(tentativas > 0){
           var resposta = document.getElementById("box-resposta")
           resposta.innerText = "";
           var status = verificaSeLetraNaoFoiDigitada(letra);
           if(status == 1){
               resposta.innerText = "A letra " + letra + " já foi usada!";
           } else {
               mudarStyleLetra("tecla-" + letra)
               comparaListas(letra)
               montarPalavraNaTela(palavraSecreta)
           }
      }
}
 function verificaSeLetraNaoFoiDigitada(letra){
     if(letrasDigitadas.indexOf(letra) >= 0){
          return 1; // already used
     } else {
          letrasDigitadas.push(letra);
          return 2; // new
     }
 }
 function mudarStyleLetra(tecla){
      document.getElementById(tecla).style.background="#334155";
      document.getElementById(tecla).style.color="#64748b";
      document.getElementById(tecla).style.transform="scale(0.95)";
      document.getElementById(tecla).style.cursor="not-allowed";
}
 function comparaListas(letra){
      var resposta = document.getElementById("box-resposta")
      var letraNorm = letra.normalize('NFD').replace(/[\u0300-\u036f]/g, "");
      var acertou = false;
      
      for(let i = 0; i < palavraSecretaPorLetra.length; i++){
          var letraPalavra = palavraSecretaPorLetra[i].normalize('NFD').replace(/[\u0300-\u036f]/g, "");
          if(letraPalavra === letraNorm){
               listaDinamica[i] = palavraSecretaPorLetra[i];      
               acertou = true;
          }    
      }
      
      if(!acertou){// significa que a letra não existe na palavra secreta
           tentativas--
           var tentativasRestantes = document.getElementById("box-tentativas")
           tentativasRestantes.innerHTML = "💖 TENTATIVAS: " + tentativas
           if(tentativas == 0){  
                resposta.innerHTML = "💀 FIM DE JOGO! A PALAVRA ERA: " + palavraSecreta;
                resposta.style.backgroundColor = "#ef4444";
                jogoFinalizado = true;
           }
      }
      var vitoria = true;
      for (let i = 0; i < palavraSecretaPorLetra.length; i++) {
           if (listaDinamica[i] != palavraSecretaPorLetra[i]) { 
                vitoria = false;
           }
      }
      if(vitoria && tentativas > 0){
           resposta.innerHTML = "🏆 PARABÉNS! VOCÊ VENCEU!";
           resposta.style.backgroundColor = "#22c55e";
           jogoFinalizado = true;
      }
 }

 function setTema(novoTema){
      localStorage.setItem('tema', novoTema);
      temaAtual = novoTema;
      reiniciarJogo();
 }

 function reiniciarJogo(){
      location.reload();
 }
 

// Adiciona suporte ao teclado físico
document.addEventListener("keydown", function(event) {
    if(jogoFinalizado) return;
    const codigo = event.keyCode;
    if(codigo >= 65 && codigo <= 90) { // Apenas letras A-Z
        verificaLetraEscolhida(event.key.toUpperCase());
    }
});
