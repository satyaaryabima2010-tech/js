class Hewan {
    constructor(nama) {
        this.nama = nama
    }

}

class Kuda extends Hewan {
  keahlian() {
    console.log(`${this.nama} ahli berlari`)
  }
}

const kuda = new Kuda("Kuda");
kuda.keahlian();
