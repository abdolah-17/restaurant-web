# Noor Ember Restoran Sitesi

**Noor Ember** markası için hazırlanmış, modern sunum ve yönlendirilmiş sipariş deneyimine odaklanan statik, çok sayfalı bir restoran web sitesidir.

## Genel Bakış

Bu proje şu teknolojilerle oluşturuldu:

- `HTML`
- `CSS`
- `JavaScript` ve herhangi bir framework yok

Projeyi yerelde çalıştırmak için derleme adımı veya paket kurulumu gerekmez.

## Sayfalar

- `index.html`: karşılama alanı, hızlı arama, öne çıkan kategoriler ve seçili ürünler.
- `categories.html`: pizza, burger ve momo kategorilerini gösteren sayfa.
- `category-foods.html`: kategori filtreleme ve URL tabanlı arama içeren etkileşimli menü sayfası.
- `order.html`: canlı fiyat, adet, ek ürün ve tahmini süre güncellemesi yapan sipariş sayfası.

## Özellikler

- Masaüstü ve mobil için duyarlı tasarım.
- Özel mobil gezinme menüsü.
- Kaydırma sırasında görünme animasyonları.
- Kategoriye göre menü filtreleme.
- Ana sayfa ve menü sayfasından arama akışı.
- Canlı sipariş toplamı güncellemesi.
- Seçilen ürün bilgisinin `URL query parameters` ile aktarılması.

## Projeyi Çalıştırma

### En hızlı yöntem

`index.html` dosyasını doğrudan tarayıcıda açın.

### Yerel sunucu ile

Proje klasöründe şunu çalıştırın:

```powershell
python -m http.server 8000
```

Ardından şu adresi açın:

```text
http://localhost:8000
```

### VS Code ile

`Live Server` eklentisini kullanıp `index.html` dosyasını açabilirsiniz.

## Proje Yapısı

```text
Resturant-web/
|-- index.html
|-- categories.html
|-- category-foods.html
|-- order.html
|-- css/
|   `-- style.css
|-- js/
|   `-- main.js
|-- images/
|   |-- bg.jpg
|   |-- burger.jpg
|   |-- logo.png
|   |-- menu-burger.jpg
|   |-- menu-momo.jpg
|   |-- menu-pizza.jpg
|   |-- momo.jpg
|   `-- pizza.jpg
```

## Arayüz Mantığı

`js/main.js` şu görevleri yönetir:

- mobil menü davranışı
- kaydırma sırasında header durumu
- görünme animasyonları
- menü filtreleme ve arama bağlamı
- canlı sipariş özeti güncellemesi
- telif yılı bilgisinin otomatik güncellenmesi

## Özelleştirme

Hızlı düzenlemeler için:

- metinler ve içerik: `HTML` dosyaları
- renkler, tipografi, yerleşim ve efektler: `css/style.css`
- etkileşimler ve sayfa davranışları: `js/main.js`
- görseller: `images/`

## Not

Harici fontlar sayfa dosyalarında `Google Fonts` üzerinden yüklenir.
