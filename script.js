//pegamos o canvas do HTML
let canvas=document.getElementById("gameArea");
let ctx=canvas.getContext("2d");

const tamanhoJogador = 50;
const velocidade = 10;
//jogador(transformarjogador em objeto)

let jogador={
 x:50,
 y:50,
 tamanho:tamanhoJogador,
 cor:"blue"
};

//array de inimigos
let inimigos=[
    {x:200, y:50, tamanho:50, cor:"red", dx:10, dy:10},
    {x:100, y:100, tamanho:100, cor:"orange", dx:5, dy:-10},
    {x:25, y:25, tamanho:25, cor:"yellow", dx:-5, dy:5}
];

//função para desenhar o jogador
function quadrado(){
    ctx.fillStyle=jogador.cor;
    ctx.fillRect(jogador.x,jogador.y,jogador.tamanho,jogador.tamanho);
}

//desenha os inimigos
function desenharInimigos(){
inimigos.forEach((inimigo)=>{
    ctx.fillStyle=inimigo.cor;
    ctx.fillRect(inimigo.x,inimigo.y,inimigo.tamanho,inimigo.tamanho);
});
}

//movimento dos inimigos
function moverInimigos(){
    inimigos.forEach((inimigo)=>{
        inimigo.x= inimigo.x + inimigo.dx;
        inimigo.y= inimigo.y + inimigo.dy;


        //caso bata nas bordas, inverte a direção
        if(inimigo.x<=0||inimigo.x+inimigo.tamanho>=canvas.width){
            inimigo.dx*=-1;
        }
         if(inimigo.y<=0||inimigo.y+inimigo.tamanho>=canvas.height){
            inimigo.dy*=-1;
         }
    });
}

//movendo jogador com o teclado
let teclas= {};
document.addEventListener("keydown",(event)=>{
    teclas[event.key]=true;

    //impede que as setas rolem a pagina
    if(["ArrowUp", "ArrowRight","ArrowLeft", "ArrowDown"].includes(event.key)){
        event.preventDefault();
    }
});
document.addEventListener("keyup",(event)=>{
    teclas[event.key]=false;
});

function moverJogador(){
if(teclas["ArrowUp"]) jogador.y -=velocidade;{
    if(teclas["ArrowDown"]) jogador.y +=velocidade;
        if(teclas["ArrowLeft"]) jogador.x -=velocidade;
if(teclas["ArrowUp"]) jogador.x +=velocidade;

//limites da tela
if (jogador.x<0){jogador.x=0;
if(jogador.y<0){jogador.y=0;
if(jogador.x+jogador.tamanho>canvas.width){jogador.x=canvas.width-jogador.tamanho;
if(jogador.y+jogador.tamanho>canvas.height){jogador.y=canvas.height-jogador.tamanho;
}
//verifica colisão
function houveColisao(jogador, inimigo){
    return (
jogador.x<inimigo.x + inimigo.tamanho &&
jogador.x+tamanho > inimigo.x &&
jogador.y<inimigo.y + inimigo.tamanho &&
jogador.y+tamanho > inimigo.y 
    );
}

//função reiniciar
function reiniciar(){
    jogador.x= 100;
    jogador.y= 50;
    inicio= Date.now();
}

//controle de tempo para vitoria
let inicio = Date.now();

//loop do jogo
function gameLoop(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    moverJogador();

    desenharInimigos();


//verifica a colisão com todos os inimigos
inimigos.forEach((inimigo)=>{
    if(houveColisao(jogador, inimigo)){
        alert("Game Over");
        reiniciar();
    }
    requestAnimationFrame(gameLoop);
}
    
//atualiza o jogo
gameLoop();