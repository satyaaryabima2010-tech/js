let nama = "Athar Dhiya Ulhaq";
let tahunSekarang = 2025;
let tahunLahir = 2009;
let umur = tahunSekarang - tahunLahir;
let ktp;
let sisaTahun;

if (umur > 17) {
    ktp = "Saya sudah bisa membuat KTP";
    console.log(`Nama saya: ${nama}\n`);
    console.log(`Umur saya: ${umur} tahun\n`);
    console.log(`${ktp}`);
} else if (umur < 17) {
    sisaTahun = 17 - umur;
    console.log(`Nama saya: ${nama}\n`);
    console.log(`Umur saya: ${umur} tahun\n`);
    console.log(`Saya sudah bisa membuat KTP dalam kurun waktu ${sisaTahun} tahun\n`);
}
