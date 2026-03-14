class Hewan {
    constructor(nama) {
        this.nama = nama
    }

    keahlian() {
        console.log(`${this.nama} mempunyai keahlian`);
    }
}

class Ikan extends Hewan {
    keahlian() {
        console.log(`${this.nama} ahli berenang`)
    }
}

class Harimau extends Hewan {
    keahlian() {
        console.log(`${this.nama} ahli berburu`)
    }
}

const ikan = new Ikan("Hiu");
const harimau = new Harimau("Harimau");
ikan.keahlian(); // memanggil method dari ikan
harimau.keahlian(); // memanggil method dari harimau