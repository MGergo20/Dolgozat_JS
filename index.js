import { felsorolasMegjelenit, megjelenit } from "./todoMegjelenites.js";
import { TODOLISTA } from "./adat.js";
import { rendezesEsemenykezelok, rendezesEsemenykezelokHamis, rendezesEsemenykezelokTeljes } from "./fuggvenyek.js";

let felsorolasElem = document.getElementById("felsorolas")


felsorolasMegjelenit(TODOLISTA,felsorolasElem);

rendezesEsemenykezelok(TODOLISTA, felsorolasElem)
rendezesEsemenykezelokHamis(TODOLISTA, felsorolasElem)
rendezesEsemenykezelokTeljes(TODOLISTA, felsorolasElem)

