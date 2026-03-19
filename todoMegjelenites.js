import { TODOLISTA } from "./adat.js";

export function megjelenit(adat = {feladat, hatarido, kesz}, felsorolasElem ) {
    felsorolasElem.innerHTML += `
        <li>
          <span>${adat.feladat}</span>
          <span>${adat.hatarido}</span>
          <span>${adat.kesz}</span>
        </li>
  `;
}
export function felsorolasMegjelenit(TODOLISTA, felsorolasElem) {
    for (let i = 0; i < TODOLISTA.length; i++) {
        megjelenit(TODOLISTA[i],felsorolasElem)
    }
}