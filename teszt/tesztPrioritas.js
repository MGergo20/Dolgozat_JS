import { prioritas } from "../fuggvenyek.js";

prioritasTeszt();
export function prioritasTeszt() {
  const TESZTESETEK = [
    {
      hatarido: 1000,
      maiDatum: 500,
      kesz: true,
      szoveg: "Sürgős mert a feladatra nincs sok idő",
    },
    {
      hatarido: 2500,
      maiDatum: 2000,
      kesz: true,
      szoveg: "sürgős, mert kevesebb idő van rá",
    },
    {
      hatarido: 50000,
      maiDatum: 1500,
      kesz: true,
      szoveg: "Nagyon ráér, mert sok az idő mire elkell készülnie",
    },
    {
      hatarido: 50000,
      maiDatum: 50000,
      kesz: false,
      szoveg: "Egyenlő összeg!",
    },
  ];
  for (let index = 0; index < TESZTESETEK.length; index++) {
    console.assert(
      prioritas(TESZTESETEK[index].hatarido, TESZTESETEK[index].maiDatum) ===
        TESZTESETEK[index].kesz,
      TESZTESETEK[index].szoveg,
    );
  }
  console.log("A teszt lefutott");
}
