import { API_ADRESI } from "./config.js";

export async function istekGonder(yol, secenekler = {}) {
    const cevap = await fetch(API_ADRESI + yol, secenekler);

    if (cevap.status === 204) return null;

    const veri = await cevap.json();

    if (!cevap.ok) {
        const hata = new Error(veri.hata);
        hata.durumKodu = cevap.status;
        hata.ayrintilar = veri.ayrintilar || [];
        throw hata;
    }

    return veri;
}

export function urunleriGetir(parametreler = {}) {
    const sorgu = new URLSearchParams(parametreler).toString();
    return istekGonder("/api/urunler" + (sorgu ? "?" + sorgu : ""));
}

export function siparisOlustur(veri) {
    return istekGonder("/api/siparisler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(veri)
    });
}

export function siparisGetir(id) {
    return istekGonder("/api/siparisler/" + id);
}
