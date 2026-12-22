import "./style.css";
import { menuGoster } from "./musteri.js";
import { yonetimGoster } from "./yonetim.js";

const app = document.querySelector("#app");

document.querySelector("#musteri").onclick = () => menuGoster(app);
document.querySelector("#yonetim").onclick = () => yonetimGoster(app);

console.log("Sirac Kara - 260053008 - BPR 103");

menuGoster(app);