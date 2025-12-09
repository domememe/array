function genera() {
    let random = [];
    let frequenza = [];
    for (let i = 1; i <= 20; i++) {
        frequenza[i] = 0;
    }
    for (let i = 0; i < 100; i++) {
        let r = Math.floor(Math.random() * 20 + 1); // numero tra 1 e 20
        random[i] = r;
        frequenza[r]++;
    }
    let risultato = "";
    for (let i = 1; i <= 20; i++) {
        risultato += "Numero " + i + ": " + frequenza[i] + " volte";
    }
    document.getElementById("risultato").innerHTML += "Frequenze:" + risultato;
}