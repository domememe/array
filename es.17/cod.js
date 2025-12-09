function genera(){
    let n = [];
    for ( let i = 0 ; i < 100; i++){
        n[i] = Math.floor(Math.random()*100+1)
    }
    document.getElementById("genera").disabled=me;
    document.getElementById("array").innerHTML= n.join(",");
    let n1 =[];
    let n2 =[];
    let n3 =[];
    let n4 =[];
    let n5 =[];
    let n6 =[];
    let n7 =[];
    let n8 =[];
    let n9 =[];
    let n10 =[];
    for (let i = 0; i < 100; i++){
        if(n[i] < 10){
            n1.push(n[i]);
        }else if ( n[i] < 20){
            n2.push(n[i]);
        }else if ( n[i] < 30){
            n3.push(n[i]);
        }else if ( n[i] < 40){
            n4.push(n[i]);
        }else if ( n[i] < 50){
            n5.push(n[i]);
        }else if ( n[i] < 60){
            n6.push(n[i]);
        }else if ( n[i] < 70){
            n7.push(n[i]);
        }else if ( n[i] < 80){
            n8.push(n[i]);
        }else if ( n[i] < 90){
            n9.push(n[i]);
        }else{
            n10.push(n[i]);
        }
    }   document.getElementById("risultato")="N1=" + n1.join(",") + "<br>N2=" + n2.join(",") +"<br>N3=" + n3.join(",")  +"<br>N4=" + n4.join(",") + "<br>N5=" + n5.join(",") +"<br>N6=" + n6.join(",") +"<br>N7=" + n7.join(",") +"<br>N8=" + n8.join(",") +"<br>N9="+ n9.join(",") +"<br>N10=" + n10.join(",");
}