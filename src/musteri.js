import { kurlariGetir, fiyatYaz } from "./doviz.js";
import { siparisPaneli } from "./siparis.js";
import { sepeteEkle, sepetGoster } from "./sepet.js";
import { urunleriGetir } from "./api.js";

export async function menuGoster(app) {
    app.innerHTML = `
        <h2>Menümüz</h2>
        <label>Para birimi:
            <select id="paraBirimi">
                <option value="TRY">TL</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
            </select>
        </label>
        <p id="kurBilgi"></p>
        <section id="filtreler">
            <input id="ara" placeholder="Ürün ara...">
            <select id="kategori">
                <option value="">Tüm kategoriler</option>
                <option value="sicak-kahve">Sıcak kahve</option>
                <option value="soguk-kahve">Soğuk kahve</option>
                <option value="kahvalti">Kahvaltı</option>
                <option value="atistirmalik">Atıştırmalık</option>
                <option value="soguk-icecek">Soğuk içecek</option>
                <option value="tatli">Tatlı</option>
            </select>
            <select id="sirala">
                <option value="">Varsayılan</option>
                <option value="fiyat-artan">Artan fiyat</option>
                <option value="fiyat-azalan">Azalan fiyat</option>
            </select>
            <input id="enFazlaFiyat" type="number" min="0" placeholder="En fazla fiyat">
            <label><input id="vejetaryen" type="checkbox"> Vejetaryen</label>
            <label><input id="stokta" type="checkbox"> Stokta olanlar</label>
        </section>
        <p id="sonuc"></p>
        <section id="urunler"></section><section id="sepet"></section><section id="siparis"></section>
    `;

    const liste = app.querySelector("#urunler");
    const sonuc = app.querySelector("#sonuc");
    let istekNo = 0;

    async function yukle() {
        const no = ++istekNo;
        const filtreler = {};

        for (const alan of ["ara", "kategori", "sirala", "enFazlaFiyat"]) {
            const deger = app.querySelector("#" + alan).value;
            if (deger !== "") filtreler[alan] = deger;
        }

        for (const alan of ["vejetaryen", "stokta"]) {
            if (app.querySelector("#" + alan).checked)
                filtreler[alan] = "true";
        }

        sonuc.textContent = "Yükleniyor...";

        try {
            const urunler = await urunleriGetir(filtreler);
            let para = app.querySelector("#paraBirimi")?.value || "TRY";
            let kur = {};
            const kurBilgi = app.querySelector("#kurBilgi");

            if (para !== "TRY") {
                try {
                    kur = await kurlariGetir();
                    if (kurBilgi) kurBilgi.textContent = "Güncel döviz kuru kullanılıyor.";
                } catch {
                    para = "TRY";
                    if (kurBilgi) kurBilgi.textContent = "Kur alınamadı. TL gösteriliyor.";
                }
            } else if (kurBilgi) {
                kurBilgi.textContent = "";
            }
            if (no !== istekNo) return;

            liste.replaceChildren();
            sonuc.textContent = urunler.length + " ürün bulundu.";

            for (const urun of urunler) {
                const kart = document.createElement("article");
                const baslik = document.createElement("h3");
                const aciklama = document.createElement("p");
                const fiyat = document.createElement("strong");
                const stok = document.createElement("p");

                baslik.textContent = urun.ad;
                aciklama.textContent = urun.aciklama;
                fiyat.textContent = fiyatYaz(urun.fiyat, para, kur);
                stok.textContent = urun.stokta ? "Stokta var" : "Tükendi";

                kart.append(baslik, aciklama, fiyat, stok);
                const ekle = document.createElement("button");
                ekle.textContent = "Sepete ekle";
                ekle.disabled = !urun.stokta;
                ekle.onclick = () => {
                    sepeteEkle(urun);
                    sepetGoster(app.querySelector("#sepet"));
                };
                kart.append(ekle);
                liste.appendChild(kart);
            }
        } catch (hata) {
            if (no !== istekNo) return;
            sonuc.textContent = "Menü yüklenemedi: " + hata.message;
        }
    }

    app.querySelector("#filtreler").addEventListener("input", yukle);
    sepetGoster(app.querySelector("#sepet"));
    siparisPaneli(app.querySelector("#siparis"), app.querySelector("#sepet"));
    app.querySelector("#paraBirimi").onchange = yukle;
    await yukle();
}
