function genera(){
    let n = parseInt(document.getElementById("num").value);
    if (!n || n < 0){
        document.getElementById("errore").innerHTML="Errore, inserisci un numero valido";
        return;
    }
    document.getElementById("errore").innerHTML="";
    let div = document.getElementById("div");
    for ( let i = 0; i < n ; i++){
        let input = document.createElement("input");
        input.type = "number";
        input.placeholder="Inserisci un numero";
        input.id = "num" + i;
        div.appendChild(input);
        div.appendChild(document.createElement("br"));
    }
    let bottone =document.createElement("button");
    bottone.innerHTML= "Risultato"
    div.appendChild(bottone);
    bottone.onclick= () => paridispari(n)
}
function paridispari(n){
    let pari = [];
    let dispari = [];
     for (let i = 0; i < n; i++) {
            let val = parseInt(document.getElementById("num" + i).value);
            if (val % 2 === 0){
            pari.push(val);
            }else {
                dispari.push(val);
            }
        }
        document.getElementById("risultato").innerHTML =
           "I numeri pari sono: (" + pari.join(", ") + 
        ")I numeri dispari sono: (" + dispari.join(", ") + ")";
}