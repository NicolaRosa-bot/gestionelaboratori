let turni= new Map();
turni.set("08:00-09:00", ["S1", "S2", "S3"]);
turni.set("09:00-10:00", ["S4", "S5", "S6"]);
turni.set("10:00-11:00", ["S7", "S8", "S9"]);

function gestione(){
let out = document.getElementById("output");
    out.innerHTML = "";

for(let [turno, studenti] of turni){
        out.innerHTML += `Turno ${turno}: ${studenti.join(", ")}<br>`;
    }

let Studenti = 0;
for(let [,studenti] of turni){
    Studenti += studenti.length;
}
out.innerHTML += `<br>Numero turni: ${turni.size}<br>`;
out.innerHTML += `Numero totale studenti: ${Studenti}<br><br>`;


let cercastudente= document.getElementById("cercastudente").value;
let trovato=false;


for(let [turno, studenti] of turni){
    if(studenti.includes(cercastudente)){
        out.innerHTML += `Studente ${cercastudente} trovato nel turno ${turno}<br><br>`;
        trovato=true;    
    }
}
if(!trovato){
    out.innerHTML += `Studente ${cercastudente} non presente in nessun turno<br><br>`;
}

let aggiungistudente= document.getElementById("aggiungistudente").value;
turni.delete("08:00-09:00");
turni.set("08:00-09:00", ["S1", "S2", "S3", aggiungistudente]);
out.innerHTML += `Aggiunto studente ${aggiungistudente} al turno 09:00-10:00<br><br>`;

let rimuovistudente= document.getElementById("rimuovistudente").value;

for(let [, studenti] of turni){
    if(rimuovistudente==studenti){
        turni.delete(studenti);
        out.innerHTML += `Studente ${rimuovistudente} rimosso<br><br>`;
    }else{
        out.innerHTML += `Lo studente ${aggiungistudente} non è presente nella lista<br><br>`;
    }


}



}


    

