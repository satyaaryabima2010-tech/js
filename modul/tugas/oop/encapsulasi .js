class Hewan {
    #umur
    constructor(nama, umur) {
        this.nama = nama;
        this.#umur = umur;
    }

    getUmur() {
        return this.#umur
    }

    setUmur(jumlah) {
        if (jumlah < 0) {
            console.log("umur tidak boleh negatif")
        } else {
            this.umur = jumlah
        }
    }
}

const kucing = new Hewan("kucing", 10)
kucing.umur = -20 // tidak berubah karna sudah di kunci di fungsi setUmur

kucing.setUmur(20)
console.log(kucing.getUmur()) // 20