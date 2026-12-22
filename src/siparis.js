import { siparisOlustur, siparisGetir } from "./api.js";
import { sepetiGetir, sepetiTemizle, sepetGoster } from "./sepet.js";
import confetti from "canvas-confetti";

export function siparisPaneli(alan, sepetAlani) {
    alan.innerHTML = `
        <h2>Sipariş ver</h2>
        <input id="masa" type="number" min="1" max="30" placeholder="Masa numarası">
        <button id="gonder">Siparişi gönder</button>
        <p id="mesaj" role="status"></p>
        <h2>Sipariş takibi</h2>
        <input id="takip" type="number" min="1" placeholder="Sipariş numarası">
        <button id="sorgula">Sorgula</button>
        <p id="durum" role="status"></p>
    `;

    const mesaj = alan.querySelector("#mesaj");
    const gonder = alan.querySelector("#gonder");

    gonder.onclick = async () => {
        const masaNo = Number(alan.querySelector("#masa").value);
        const kalemler = sepetiGetir().map(u => ({
            urunId: u.id,
            adet: u.adet
        }));

        if (!kalemler.length || !Number.isInteger(masaNo) || masaNo < 1 || masaNo > 30) {
            mesaj.textContent = "Sepeti ve masa numarasını kontrol edin.";
            return;
        }

        gonder.disabled = true;

        try {
            const siparis = await siparisOlustur({ masaNo, kalemler });
            mesaj.textContent = "Sipariş alındı! Numara: " + siparis.id;
            alan.querySelector("#takip").value = siparis.id;
            localStorage.setItem("sonSiparis", siparis.id);
            sepetiTemizle();
            sepetGoster(sepetAlani);
            confetti({ particleCount: 80, spread: 70 });
        } catch (hata) {
            mesaj.textContent = hata.message + " " + (hata.ayrintilar || []).join(", ");
        } finally {
            gonder.disabled = false;
        }
    };

    alan.querySelector("#takip").value = localStorage.getItem("sonSiparis") || "";

    alan.querySelector("#sorgula").onclick = async () => {
        const durum = alan.querySelector("#durum");

        try {
            const id = Number(alan.querySelector("#takip").value);
            const siparis = await siparisGetir(id);
            durum.textContent = "Durum: " + siparis.durum + " | Toplam: " + siparis.toplam + " TL";
        } catch (hata) {
            durum.textContent = hata.message;
        }
    };
}
