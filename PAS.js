let hargaAwal = 200000;
let diskonUtama = 20;
let isMember = true;

let hargasetelahDiskonUtama = hargaAwal - (hargaAwal * diskonUtama / 100);
let hargaAkhir;

if (isMember) {
    console.log("Diskon tambahan 10% diberikan.");
    hargaAkhir = hargasetelahDiskonUtama - (hargasetelahDiskonUtama * 10 / 100);
}else{
    console.log("Diskon tambahan tidak diberikan.");
    hargaAkhir = hargasetelahDiskonUtama;
    
}
    console.log("Harga awal: " + hargaAwal);
    console.log("Diskon utama: " + diskonUtama + "%");
    console.log("Harga setelah diskon utama:" + hargasetelahDiskonUtama);
    console.log("Harga akhir: " + hargaAkhir);
    



