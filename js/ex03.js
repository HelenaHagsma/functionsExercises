var gc, f
gc=prompt("Informe o grau Celsius: ")

function conversao(gc){

    f = (gc * 1.8) + 32
    alert("A conversão de Graus Celsius para Fahrenheit é: "+f)
}
conversao((gc))

document.write("<h1>Exercício 03</h1>")
document.write("<h2>Conversão de Celsius para Fahrenheit: </h2>"+"<h2>"+gc+" °C</h2>"+"<h2>🡣</h2>"+ "<h2>"+f+" °F</h2>")