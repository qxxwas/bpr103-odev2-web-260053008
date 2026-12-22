import "./style.css";
import { menuGoster } from "./musteri.js";

const app = document.querySelector("#app");

document.querySelector("#musteri").onclick = () => menuGoster(app);

document.querySelector("#yonetim").onclick = () => {
    app.innerHTML = "<h2>Yönetim Paneli</h2>";
};

menuGoster(app);
