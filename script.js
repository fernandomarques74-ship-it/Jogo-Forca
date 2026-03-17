var letrasDigitadas= [];
var palavraSecretaPorLetra = [];
var listaDinamica = [];
var tentativas = 6;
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
     for(i = 0; i < palavraSecreta.length; i++ ){ 
          if(listaDinamica[i] == undefined){
               listaDinamica[i] = "&nbsp;"
               palavraTela.innerHTML = palavraTela.innerHTML + "<div class='letras'>"+ listaDinamica[i] +"</div>"
          } 
          else{
               palavraTela.innerHTML = palavraTela.innerHTML + "<div class='letras'>"+ listaDinamica[i] +"</div>"
          }
     }
}

 function verificaLetraEscolhida(letra){
      if(tentativas > 0){
           var resposta = document.getElementById("box-resposta")
           resposta.innerText = "";
           var status = verificaSeLetraNaoFoiDigitada(letra);
           if(status == 1){
               resposta.innerText = "A letra >>> " + letra + " <<< já foi usada"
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
      document.getElementById(tecla).style.background="#010649ff"   
      document.getElementById(tecla).style.color="#FFFFFF"  
}
 function comparaListas(letra){
      var resposta = document.getElementById("box-resposta")
      var pos = palavraSecretaPorLetra.indexOf(letra);
      if(pos < 0){// significa que a letra não existe na palavra secreta
           tentativas--
           var tentativasRestantes = document.getElementById("box-tentativas")
           tentativasRestantes.innerHTML = "TENTATIVAS : " + tentativas
           if(tentativas == 0){  
                resposta.innerHTML = "FIM : A PALAVRA SECRETA ERA - " + palavraSecreta
           }
      }
      else{
           for(i = 0; i < palavraSecretaPorLetra.length; i++){
               if(palavraSecretaPorLetra[i] == letra){
                    listaDinamica[i] = palavraSecretaPorLetra[i];      
               }    
          }   
      } 
      var vitoria = "sim";
      for (var i = 0; i < palavraSecretaPorLetra.length; i++) {
           if (listaDinamica[i] != palavraSecretaPorLetra[i]) { 
                vitoria = "não"
           }
      }
      if(vitoria == "sim"){
           resposta.innerHTML = "PARABÉNS"
           tentativas = 0;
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
 







