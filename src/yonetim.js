import { istekGonder, urunleriGetir } from "./api.js";

export function yonetimGoster(app) {
    app.innerHTML = `
        <h2>Yönetim Paneli</h2>
        <p id="bildirim" role="status"></p>

        <form id="urunForm">
            <h3>Ürün işlemleri</h3>
            <input name="ad" placeholder="Ürün adı" required>
            <select name="kategori">
                <option value="sicak-kahve">Sıcak kahve</option>
                <option value="soguk-kahve">Soğuk kahve</option>
                <option value="kahvalti">Kahvaltı</option>
                <option value="atistirmalik">Atıştırmalık</option>
                <option value="soguk-icecek">Soğuk içecek</option>
                <option value="tatli">Tatlı</option>
            </select>
            <input name="fiyat" type="number" min="0.01" step="0.01" placeholder="Fiyat" required>
            <textarea name="aciklama" placeholder="Açıklama" required></textarea>
            <label><input name="vejetaryen" type="checkbox"> Vejetaryen</label>
            <label><input name="stokta" type="checkbox" checked> Stokta</label>
            <button id="kaydet">Ekle</button>
            <button type="button" id="vazgec">Vazgeç</button>
        </form>

        <h3>Ürün listesi</h3>
        <section id="yonetimUrunler"></section>

        <h3>Siparişler</h3>
        <select id="durumFiltre">
            <option value="">Tümü</option>
            <option value="hazirlaniyor">Hazırlanıyor</option>
            <option value="hazir">Hazır</option>
            <option value="teslim-edildi">Teslim edildi</option>
        </select>
        <button id="yenile">Yenile</button>
        <section id="siparisListesi"></section>
    `;

    const form = app.querySelector("#urunForm");
    const bildirim = app.querySelector("#bildirim");
    const urunAlani = app.querySelector("#yonetimUrunler");
    const siparisAlani = app.querySelector("#siparisListesi");
    const durumFiltre = app.querySelector("#durumFiltre");
    const kaydet = app.querySelector("#kaydet");

    let duzenlenen = null;

    function hataGoster(hata) {
        bildirim.replaceChildren();
        const baslik = document.createElement("p");
        baslik.textContent = hata.message;
        bildirim.append(baslik);

        const liste = document.createElement("ul");

        for (const ayrinti of hata.ayrintilar || []) {
            const satir = document.createElement("li");
            satir.textContent = ayrinti;
            liste.append(satir);
        }

        bildirim.append(liste);
    }

    function buton(metin, islem) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = metin;
        b.onclick = islem;
        return b;
    }

    function sifirla() {
        duzenlenen = null;
        form.reset();
        kaydet.textContent = "Ekle";
    }

    async function urunleriYukle() {
        try {
            const urunler = await urunleriGetir();
            urunAlani.replaceChildren();

            for (const u of urunler) {
                const kart = document.createElement("article");
                kart.textContent = `${u.ad} - ${u.fiyat} TL - ${u.stokta ? "Stokta" : "Tükendi"}`;

                kart.append(buton("Düzenle", () => {
                    duzenlenen = u.id;

                    for (const alan of ["ad", "kategori", "fiyat", "aciklama"])
                        form.elements[alan].value = u[alan];

                    form.elements.vejetaryen.checked = u.vejetaryen;
                    form.elements.stokta.checked = u.stokta;
                    kaydet.textContent = "Güncelle";
                    form.scrollIntoView({ behavior: "smooth" });
                }));

                kart.append(buton("Sil", async () => {
                    if (!confirm(u.ad + " silinsin mi?")) return;

                    try {
                        await istekGonder("/api/urunler/" + u.id, {
                            method: "DELETE"
                        });
                        bildirim.textContent = "Ürün silindi.";
                        urunleriYukle();
                    } catch (hata) {
                        hataGoster(hata);
                    }
                }));

                urunAlani.append(kart);
            }
        } catch (hata) {
            hataGoster(hata);
        }
    }

    form.onsubmit = async e => {
        e.preventDefault();

        const veri = {
            ad: form.elements.ad.value,
            kategori: form.elements.kategori.value,
            fiyat: Number(form.elements.fiyat.value),
            aciklama: form.elements.aciklama.value,
            vejetaryen: form.elements.vejetaryen.checked,
            stokta: form.elements.stokta.checked
        };

        kaydet.disabled = true;

        try {
            await istekGonder(
                "/api/urunler" + (duzenlenen ? "/" + duzenlenen : ""),
                {
                    method: duzenlenen ? "PUT" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(veri)
                }
            );

            bildirim.textContent = "Ürün kaydedildi.";
            sifirla();
            urunleriYukle();
        } catch (hata) {
            hataGoster(hata);
        } finally {
            kaydet.disabled = false;
        }
    };

    app.querySelector("#vazgec").onclick = sifirla;

    async function siparisleriYukle() {
        try {
            const filtre = durumFiltre.value;

            const siparisler = await istekGonder(
                "/api/siparisler" + (filtre ? "?durum=" + filtre : "")
            );

            siparisAlani.replaceChildren();

            for (const s of siparisler) {
                const kart = document.createElement("article");
                const bilgi = document.createElement("p");

                bilgi.textContent = `#${s.id} | Masa ${s.masaNo} | ${s.toplam} TL | ${s.durum}`;
                kart.append(bilgi);

                const tarih = document.createElement("p");
                tarih.textContent = new Date(s.olusturmaTarihi).toLocaleString("tr-TR");
                kart.append(tarih);

                for (const k of s.kalemler) {
                    const satir = document.createElement("p");
                    satir.textContent = `${k.ad} x ${k.adet}`;
                    kart.append(satir);
                }

                const sonraki = {
                    hazirlaniyor: "hazir",
                    hazir: "teslim-edildi"
                }[s.durum];

                if (sonraki) {
                    kart.append(buton(
                        sonraki === "hazir" ? "Hazır" : "Teslim edildi",
                        async () => {
                            try {
                                await istekGonder("/api/siparisler/" + s.id, {
                                    method: "PUT",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ durum: sonraki })
                                });
                                siparisleriYukle();
                            } catch (hata) {
                                hataGoster(hata);
                            }
                        }
                    ));
                }

                if (s.durum === "hazirlaniyor") {
                    kart.append(buton("İptal et", async () => {
                        if (!confirm("Sipariş iptal edilsin mi?")) return;

                        try {
                            await istekGonder("/api/siparisler/" + s.id, {
                                method: "DELETE"
                            });
                            siparisleriYukle();
                        } catch (hata) {
                            hataGoster(hata);
                        }
                    }));
                }

                siparisAlani.append(kart);
            }

            if (!siparisler.length)
                siparisAlani.textContent = "Sipariş bulunamadı.";
        } catch (hata) {
            hataGoster(hata);
        }
    }

    durumFiltre.onchange = siparisleriYukle;
    app.querySelector("#yenile").onclick = siparisleriYukle;

    urunleriYukle();
    siparisleriYukle();
}