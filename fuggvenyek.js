import { TODOLISTA } from "./adat.js";
import { felsorolasMegjelenit } from "./todoMegjelenites.js";

export function rendezes(lista) {
  let keszElem = document.getElementById("kesz");
  keszElem.addEventListener("click", function () {
    lista.sort(function (a, b) {
      return a.kesz > b.kesz ? -1 : +1;
    });
    felsorolasMegjelenit(lista);
  });
}
