const tahunSekarang = 2025
const tahunLahir = 2010
const umur = tahunsekarang - tahunLahir
const sisaumurbuatKTP = 17 - umur


if ( umur >= 17 ) {
    console.log(`Boleh Membuat KTP`)

} else if (umur > 10 && umur <= 17) {
    console.log(`Anda akan membuat KTP ${sisaumurbuatKTP} tahun lagi karen umur anda ${umur} tahun`)

} else {
    console.log(`Masih lama Bos umur mu lagi ${umur} tahun`)
}