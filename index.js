import { felsorolasMegjelenit, megjelenit } from "./todoMegjelenites.js";
import { TODOLISTA } from "./adat.js";
import { rendezes } from "./fuggvenyek.js";

let felsorolasElem = document.getElementById("felsorolas")

felsorolasMegjelenit(TODOLISTA,felsorolasElem);


rendezes(TODOLISTA);