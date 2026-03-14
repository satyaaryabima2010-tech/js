class Kuda{
    constructor(warna, jenis, pemilik) {
        this.pemilik = pemilik;
        this.warna = warna;
        this.jenis = jenis;

    }
    spesies() {
        console.log(`${this.pemilik} mempunyai kuda berwarna ${this.warna} dengan jenis ${this.jenis}`);

    }
}

const kuda1 = new Kuda(`abu-abu`, `lumping`, `Budi`);
const kuda2 = new Kuda(`Putih`, `jaran`, `fela`);

kuda1.spesies();
kuda2.spesies();

