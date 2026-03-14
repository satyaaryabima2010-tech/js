class Kuda {
  #umur;

  constructor(nama, umur) {
    this.nama = nama;
    this.setUmur(umur);
  }

  getUmur() {
    return this.#umur;
  }

  setUmur(jumlah) {
    if (jumlah < 0) {
      console.log("umur tidak boleh negatif");
    } else {
      this.#umur = jumlah;
    }
  }
}

const kuda = new Kuda("Kuda", 10);
console.log(kuda.getUmur());
