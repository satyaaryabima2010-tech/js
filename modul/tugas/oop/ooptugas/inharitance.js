
class Kuda {
  constructor(pemilik, jenis) {
    this.pemilik = pemilik;
    this.jenis = jenis;
  }

  warna() {
    console.log(`${this.pemilik} mempunyai kuda berjenis ${this.jenis}`);
  }
}

class Lumping extends Kuda {
  constructor(pemilik, jenis, bulu) {
    super(pemilik, jenis);
    this.bulu = bulu;
  }

  buluLumping() {
    console.log(`Kuda lumping mempunyai bulu ${this.bulu}`);
  }
}

const kudalumping = new Lumping("Muhib", "Kuda Lumping", "putih");

kudalumping.warna();
kudalumping.buluLumping();



