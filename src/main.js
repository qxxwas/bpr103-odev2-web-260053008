import "./style.css";
import { urunleriGetir } from "./api.js";

const app = document.querySelector("#app");

async function menuGoster() {
    app.textContent = "Menü yükleniyor...";

    try {
        const urunler = await urunleriGetir();
        app.innerHTML = "<h2>Menümüz</h2>";

        for (const urun of urunler) {
            const kart = document.createElement("article");
            kart.textContent = `${urun.ad} - ${urun.fiyat} TL`;
            app.appendChild(kart);
        }
    } catch (hata) {
        app.textContent = "Menü yüklenemedi.";
    }
}

document.querySelector("#musteri").onclick = menuGoster;

document.querySelector("#yonetim").onclick = () => {
    app.innerHTML = "<h2>Yönetim Paneli</h2>";
};

menuGoster();
