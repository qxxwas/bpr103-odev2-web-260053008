# BPR 103 Ödev 2 – Kafe Sipariş Sistemi

- Ders Kodu: BPR 103
- Ders Adı: Web Tasarımı ve Kodlama
- Dönem: 2026-2027 Güz
- Öğretim Elemanı: Öğr. Gör. Hüseyin Umut Yüksel
- Ödev No: 2
- Ödev Adı: Kafe Sipariş Sistemi
- Öğrenci Adı Soyadı: Sirac Kara
- Öğrenci No: 260053008
- Program: Bilgisayar Programcılığı
- GitHub Kullanıcı Adı: qxxwas
- GitHub Repo Linki: https://github.com/qxxwas/bpr103-odev2-api-260053008, https://github.com/qxxwas/bpr103-odev2-web-260053008
- Yayın Adresi (Ön Yüz): https://qxxwas.github.io/bpr103-odev2-web-260053008/
- API Adresi: https://lunara-cafe-api.onrender.com

## LUNARA Beach Cafe

Kafe müşterileri için menü ve sipariş uygulaması.

## Özellikler

- Ürün listeleme ve arama
- Kategori, fiyat, stok ve vejetaryen filtreleri
- Sepet ve adet değiştirme
- Masa numarasıyla sipariş oluşturma
- Sipariş takibi
- Ürün yönetimi
- Sipariş durumlarının güncellenmesi
- EUR ve USD fiyat gösterimi
- Mobil uyumlu tasarım

## Teknolojiler

HTML, CSS, JavaScript, Vite, Node.js ve Express.

canvas-confetti paketi sipariş onayında animasyon göstermek için kullanılır.

## Dış API

Frankfurter döviz kuru API'si.

Belgeler: https://frankfurter.dev/

Uç nokta:
https://api.frankfurter.dev/v1/latest?base=TRY&symbols=EUR,USD

## Kurulum

npm install
npm run dev

## Build

npm run build

Build çıktısı docs klasöründe oluşur.

## Bilinen sınırlar

Render ücretsiz planında sunucu kullanılmadığında uykuya geçebilir.
İlk isteğin cevaplanması bu nedenle gecikebilir.
Kalıcı disk kullanılmadığında JSON dosyalarındaki değişiklikler
yeniden dağıtım veya sunucu yeniden başlatma sırasında kaybolabilir.
## Canli Yayin Adresleri
- API: https://lunara-cafe-api.onrender.com
- WEB: https://qxxwas.github.io/bpr103-odev2-web-260053008/
