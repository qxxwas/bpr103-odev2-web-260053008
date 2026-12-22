const sepet = new Map();

export function sepeteEkle(urun) {
    const mevcut = sepet.get(urun.id);

    if (mevcut) {
        mevcut.adet = Math.min(10, mevcut.adet + 1);
    } else {
        sepet.set(urun.id, { ...urun, adet: 1 });
    }
}

export function sepetiGetir() {
    return [...sepet.values()];
}

export function adetDegistir(id, fark) {
    const urun = sepet.get(id);
    if (!urun) return;

    urun.adet = Math.min(10, urun.adet + fark);
    if (urun.adet <= 0) sepet.delete(id);
}

export function sepetiTemizle() {
    sepet.clear();
}

export function sepetGoster(alan) {
    alan.replaceChildren();

    const baslik = document.createElement("h2");
    baslik.textContent = "Sepetim";
    alan.append(baslik);

    let toplam = 0;

    for (const urun of sepetiGetir()) {
        const satir = document.createElement("article");
        satir.textContent = `${urun.ad} x ${urun.adet} - ${(urun.fiyat * urun.adet).toFixed(2)} TL`;

        for (const fark of [-1, 1]) {
            const buton = document.createElement("button");
            buton.textContent = fark === 1 ? "+" : "-";
            buton.onclick = () => {
                adetDegistir(urun.id, fark);
                sepetGoster(alan);
            };
            satir.append(buton);
        }

        toplam += urun.fiyat * urun.adet;
        alan.append(satir);
    }

    const bilgi = document.createElement("strong");
    bilgi.textContent = "Toplam: " + toplam.toFixed(2) + " TL";
    alan.append(bilgi);
}
