var np, nt, nl, media

np=parseFloat(prompt("Digite a nota da prova: "))
nt=parseFloat(prompt("Digite a nota do trabalho: "))
nl=parseFloat(prompt("Digite a nota da lista de exercícios: "))

document.write("<h1>Exercício 01</h1>")
document.write("<h2> Suas notas são: <ul> <li> Nota da prova: (70% da nota final) --> "+np+"</li> <li> Nota do trabalho: (20% da nota final) --> "+nt+"</li> <li> Nota da lista de exercícios: (10% da nota final) --> "+nl+"</li> </ul> </h2>")

function aprovacao(np, nt, nl){

    var media
    media=(np*0.7+nt*0.2+nl*0.1)/1.0
    document.write("<h2> Sua média é: "+media+"</h2>")
    return(media)
}
var aprovMedia
aprovMedia=aprovacao(np, nt, nl)

function print(media){

    if(media>=7){
        alert("Você foi aprovado!")
        document.write("<h2> Você foi aprovado!!</h2>")
    }
    else if(media>=4 && media<=6.9){
        alert("Você terá que fazer o exame.")
        document.write("<h2> Você terá que fazer o exame.</h2>")
    }
    else{
        alert("Você foi reprovado.")
        document.write("<h2> Você foi reprovado...</h2>")
    }

}
print(aprovMedia)
