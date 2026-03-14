import { jariJari, phi } from "./data.js";
import { hitungLuasLingkaran } from "./function.js";

const luas = hitungLuasLingkaran(jariJari, phi);

console.log(
    `Hasil luas lingkaran dengan jari-jari ${jariJari} cm adalah ${luas} cm kuadrat`
);
