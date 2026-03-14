class Kucing{
    constructor(warna, jenis, pemilik) {
        this.pemilik = pemilik;
        this.warna = warna;
        this.jenis = jenis;

    }
    spesies() {
        console.log(`${this.pemilik} mempunyai kucing berwarna ${this.warna} dengan jenis ${this.jenis}`);

    }
}
class Kucing {
    constructor(warna, pemilik) {
        this.warna = warna;
        this.pemilik = pemilik;
    }

    spesies() {
        console.log(`${this.pemilik} mempunyai kucing berwarna ${this.warna}`);
    }
}

class Persia extends Kucing {
    constructor(warna, pemilik, bulu) {
        super(warna, pemilik);
        this.bulu = bulu;
    }

    buluPersia() {
        console.log(`Kucing Persia mempunyai bulu ${this.bulu}`);
    }
}

const kucingPersia = new Persia("putih", "Muhib", "panjang");

kucingPersia.spesies();
kucingPersia.buluPersia();


