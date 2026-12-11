export class Lek {
    constructor(id, nazwa, ilosc, dataWaznosci) {
        this.id = id;
        this.nazwa = nazwa;
        this.ilosc = ilosc;
        this.dataWaznosci = dataWaznosci;
    }
    render() {
        const lek = document.createElement("li");
        lek.textContent = `${this.nazwa} | Ilość: ${this.ilosc} | Ważny do: ${this.dataWaznosci}`;
        lek.style.backgroundColor = "lightblue";
        lek.style.color = "black";
        lek.style.padding = "10px";
        lek.style.borderRadius = "8px";
        lek.className = "lek";
        return lek;
    }
}
