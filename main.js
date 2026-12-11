import { Lek } from "./Lek.js";
const nazwaInput = document.getElementById("nazwaInput");
const iloscInput = document.getElementById("iloscInput");
const dataInput = document.getElementById("dataInput");
const dodajLek = document.getElementById("dodajLek");
const listaLekow = document.getElementById("listaLekow");
const komunikat = document.getElementById("komunikat");
dodajLek.addEventListener("click", () => {
    const nazwa = nazwaInput.value;
    const ilosc = Number(iloscInput.value);
    const dataWaznosci = dataInput.value;
    if (nazwa.trim() === "") {
        komunikat.textContent = "Podaj nazwę leku!";
        return;
    }
    if (ilosc <= 0 || !Number.isFinite(ilosc)) {
        komunikat.textContent = "Ilość musi być większa od zera!";
        return;
    }
    if (dataWaznosci === "") {
        komunikat.textContent = "Wybierz datę ważności!";
        return;
    }
    const nowyLek = new Lek(Date.now(), nazwa, ilosc, dataWaznosci);
    listaLekow.appendChild(nowyLek.render());
    nazwaInput.value = "";
    iloscInput.value = "";
    dataInput.value = "";
    komunikat.textContent = "Lek został dodany!";
});
