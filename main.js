// aqui ele da um acesso para ser cont rolado 
//getElementById ele esta pegando pela id dela para controla
// aqui crimos uma variavel const _ = document.getElementById("_")
const tela = document.getElementById("tela")
//parametros sao regras que dou para minha funçao fazer 
function adicionarValor( valor){// essa parte adicionarValor( valor) ele e uma fuçao que criamos para todos os valores da tela isso colocanos do lado valor exemplo olha o nuemro 7 colocamos onclick="adicionarValor(`7`)" 
    // nessa parte ela vai pegar avariavel value += ele colocou a variavel tela e funcion valor 
    tela .value += valor 
    
}
// crimaos outra funçao para C da calculadora 
function apagarTudo_C(){
    tela.value=""
} 
//crimos uma funçao para o DEL
function Del_apagar(){
    // ele pegou um valor 
    tela.value = tela.value.slice(0,-1)
}


// aqui voce vai qunatos comandos podemos colocar dentro da funçao 
function resuntado(){
 // aqui ele vai nosso resuntado final entao usamos try para vemos se a calculadora funciona 
 try{ // try tentar
      // eval e calular quanquer o perador 
    tela.value= eval(tela.value) // avalia a expressao textual (ex;"1+5*4") e coloca o resultado na tela 
                       // atençao: eval executa codigo javascript -funciona para expressao matematicas simples, mas requer cuidado com entrada do usuario

 }
 catch(error){
    tela.value="erro"
 }
}
// adicionando evento no teclado
document.addEventListener( "keydown" ,function(evento){
    const tecla = evento.key 
    if("0123456789+-*/.".includes(tecla)){
        adicionarValor(tecla)
    }
    if(tecla === "Enter" || tecla === "="){
        resuntado() 
    }
    if ( tecla === "Backspace" ){
        Del_apagar()}
    
    if ( tecla === "Escape"){
        apagarTudo_C()

    }

 })
