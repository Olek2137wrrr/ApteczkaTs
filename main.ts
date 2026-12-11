import { Lek } from "./Lek.js";


const nazwaInput = document.getElementById("nazwaInput") as HTMLInputElement;
const iloscInput = document.getElementById("iloscInput") as HTMLInputElement;
const dataInput = document.getElementById("dataInput") as HTMLInputElement;
const dodajLek = document.getElementById("dodajLek") as HTMLButtonElement;
const listaLekow = document.getElementById("listaLekow") as HTMLUListElement;
const komunikat = document.getElementById("komunikat") as HTMLParagraphElement;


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


