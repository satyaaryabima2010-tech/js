class Hewan {
    constructor(nama) {
        this.nama = nama;
    }

    suara() {
        throw new Error("Method suara harus di buat");
    }
}

class Kucing extends Hewan {
    suara() {
        console.log(`${this.nama} bersuara meong`);
    }
}

class Anjing extends Hewan {
    suara() {
        console.log(`${this.nama} bersuara guk`);
    }
}

const kucing = new Kucing(`kucing`);
kucing.suara();
