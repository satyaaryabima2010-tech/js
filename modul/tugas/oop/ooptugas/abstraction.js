class Hewan {
  constructor(nama) {
    this.nama = nama;
  }

  suara() {
    throw new Error("Method suara harus di buat");
  }
}

class Kuda extends Hewan {
  suara() {
    console.log(`${this.nama} bersuara hihihiha`);
  }
}

const hewan = new Kuda("Kuda");
hewan.suara();
