let kurlar = null;

export async function kurlariGetir() {
    if (kurlar) return kurlar;

    const cevap = await fetch(
        "https://api.frankfurter.dev/v1/latest?base=TRY&symbols=EUR,USD"
    );

    if (!cevap.ok)
        throw new Error("Döviz bilgisi alınamadı.");

    const veri = await cevap.json();

    if (!veri.rates?.EUR || !veri.rates?.USD)
        throw new Error("Kur bilgisi eksik.");

    kurlar = veri.rates;
    return kurlar;
}

export function fiyatYaz(fiyat, para, kur) {
    if (para === "TRY") return fiyat.toFixed(2) + " TL";
    return (fiyat * kur[para]).toFixed(2) + " " + para;
}