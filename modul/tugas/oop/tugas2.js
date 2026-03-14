class Motor{
    constructor(warna, transmisi, merk) {
        this.transmisi = transmisi;
        this.warna = warna;
        this.merk = merk;

    }
    jenisMotor() {
        console.log(`${this.merk} Motor berwarna ${this.warna} dengan tipe ${this.transmisi}`);
        

    }


}

const Motor1 = new Motor(`Putih`, `Matic`, `Honda beat`);
const Motor2 = new Motor(`Putih`, `Manual`, `Astrea`);
const Motor3 = new Motor(`Hitam`, `Matic`, `Mio`);

Motor1.jenisMotor();


