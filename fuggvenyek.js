import { TODOLISTA } from "./adat.js";
import { felsorolasMegjelenit } from "./todoMegjelenites.js";

export function rendezesEsemenykezelok(lista, szuloElem) {
  let keszElem = document.getElementById("kesz");

  keszElem.addEventListener("click", function () {
    console.log(this.id);
    const szures = lista.filter(function (a) {
      return a.kesz === true;
    });
    felsorolasMegjelenit(szures, szuloElem);
  });
}
export function rendezesEsemenykezelokHamis(lista, szuloElem) {
  let nincs_keszElem = document.getElementById("nincs_kesz");

  nincs_keszElem.addEventListener("click", function () {
    console.log(this.id);
    const szures = lista.filter(function (a) {
      return a.kesz === false;
    });
    felsorolasMegjelenit(szures, szuloElem);
  });
}
export function rendezesEsemenykezelokTeljes(lista, szuloElem) {
  let teljesElem = document.getElementById("teljes");
  teljesElem.addEventListener("click", function () {
    console.log(this.id);
felsorolasMegjelenit(lista, szuloElem);
    });
}
    
export function prioritas(hatarido, maiDatum, kesz) {
    const h = new Date(hatarido);
    const m = new Date(maiDatum);
    let kulonbseg = h - m;
    if(kulonbseg === 0){
        console.log("kész")
        return false
    }else if(kulonbseg < 3600){
        console.log("sürgős")
        return true
    }else if(kulonbseg < 1000){
        console.log("közepes")
        return true
    }else{
        console.log("ráér")
        return true
    }
}


