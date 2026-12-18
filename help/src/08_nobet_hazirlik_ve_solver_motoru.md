---json
{
  "pageTitle": "08. Nöbet Hazırlık, Çizelge Matrisi ve Dağıtım Motoru — RADPYS v4 Kullanım Kılavuzu",
  "h1": "Nöbet Hazırlık, Çizelge Matrisi & Dağıtım Motoru",
  "lead": "Birleşik Hazırlık ve Simülasyon ekranını (What-If senaryoları, ±10 saat mesai makası daraltma), kilitli hücre (Sabit Atama) ve tek tıkla Geri Al/Yinele destekli dağıtım motorunu, Revizyon yaşam döngüsü ile sürüm karşılaştırmasını (v1, v2...) ve 3 gün sınırlı kısmi plan iptalini yönetmenizi sağlar.",
  "overviewId": "overview",
  "badges": [
    {
      "text": "Otomatik Taslak Yedeği & Kısmi İptal",
      "tone": "amber"
    }
  ],
  "readingTime": "6 Dakika",
  "legalNote": "<strong>Denetim Güvencesi:</strong> Kural ihlali onay kutusu işaretlenerek yapılan her manuel atama onaylayan yöneticinin kimliği, tarihi ve gerekçesiyle denetim izine işlenir; yayınlanmış bir planda ay ortası kısmi iptal ise geriye dönük en fazla 3 gün ile sınırlandırılmıştır."
}
---

## Kısa Reçete: Otomatik Nöbet Dağıtımı, Matris Yönetimi ve Kısmi İptal {#quick-recipe}

:::recipe Kısa Reçete: Otomatik Nöbet Dağıtımı, Matris Yönetimi ve Kısmi İptal | 20 SANİYELİK AKIŞ
### 1. İstenen Sonuç | slate
Radyasyon maruziyet sınırlarına (35s/40s) ve klinik kurallara uyumlu, çakışmasız aylık nöbet çizelgesinin saniyeler içinde üretilmesi.

### 2. Yapılacak İşlem | cyan
<strong>[Yeni Plan]</strong> ile dönemi ve birimi oluşturun; tek ekranlı <strong>[Hazırlık Simülasyon]</strong> ekranında izin/kısıt ve kapasiteyi doğrulayıp <strong>[Plan Taslağını Kaydet]</strong>'e basın. Matris ekranında kritik nöbetleri <strong>[Sabit Atama]</strong> ile kilitleyip <strong>[Otomatik Oluştur]</strong>'u çalıştırın; gerekirse <strong>[Geri Al]</strong> / <strong>[Yinele]</strong> veya <strong>[Hazırlık Simülasyon]</strong> ile iyileştirip <strong>[Planı Onayla]</strong> ile yayına alın.

### 3. Sistem Etkisi | emerald
Dağıtım başlamadan önce mevcut taslak otomatik yedeklenir; hesaplama arayüzü dondurmadan arka planda çalışır; manuel ihlaller denetim izine mühürlenir ve ay ortası kısmi iptalde kesim tarihine kadar tutulan nöbetler korunur.

- [metric] Mesai Rejimi | 35s / 40s Standartı | slate
- [metric] Dağıtım Motoru | Arka Plan İş Parçacığı | cyan
- [metric] Taslak Güvenliği | Otomatik Yedek &amp; Geri Yükleme | emerald
- [metric] Kısmi İptal Sınırı | En Fazla 3 Gün Geri | rose
:::

## 5N1K Kural ve Arayüz Çözümleme Tablosu {#5w1h}

*Nöbet hazırlık sihirbazı, dağıtım motoru, matris kontrolleri, adalet sayacı ve kısmi iptal kuralları.*

| NE? (Bileşen / Kontrol) | NEDEN? (Amacı) | NASIL? (Çalışma Mantığı) | NE ZAMAN? (Tetiklenme) | KİM? (Yetkili Rol) |
| --- | --- | --- | --- | --- |
| <strong>Birleşik [Hazırlık Simülasyon] Ekranı ve What-If Simülatörü</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">±10s Makas, İstek &amp; Cihaz Kesintisi</span> | Kayıtlı taslağı bozmadan bekleyen personel isteklerini, cihaz bakım/arıza kesintilerini ve mesai dengesini önceden görmek. | Tek ekranda (Üst: çalışma günleri, izin/kısıtlar, kapasite; Alt: What-If Simülatörü) senaryoyu dener; <strong>[Taslağa Uygula]</strong> ile sonucu mevcut taslağa aktarır. | Yeni plan açıldığında veya çizelge ekranından <strong>[Hazırlık Simülasyon]</strong> tıklandığında. | Nöbet Planlama Sorumlusu |
| <strong>[Sabit Atama], Tek Tıkla [Geri Al] / [Yinele] &amp; [Araçlar]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Kilitli Hücre &amp; Taslak Güvenliği</span> | Kritik atamaları korumak, hatalı hamleleri hızla geri almak ve yalnızca ilk taslakta çizelgeyi sıfırlamak. | Kilitli hücreler <strong>[Otomatik Oluştur]</strong> sırasında korunur; <em>Taslak</em> ve <em>Revizyon</em> modlarında son işlemler <code>Ctrl+Z</code> / <code>Ctrl+Y</code> ile geri alınır; <strong>[Araçlar]</strong> menüsündeki temizleme seçenekleri yalnızca ilk taslakta aktiftir. | Hücre sabitlendiğinde veya düzenleme sırasında. | Birim Sorumlusu / Motor |
| <strong>[Otomatik Oluştur], Taslak Kilidi ve Mutabakat</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Akıllı Dağıtım Motoru</span> | İki ay önceki birim mutabakatı eksik kalmadan ve kilitli/onaylı nöbetleri bozmadan çizelge üretmek. | Yalnızca <em>Taslak</em> ve <em>Revizyon</em> durumundaki planlarda çalışır (<em>Birim Onaylı</em>/<em>Yayında</em>/<em>Arşiv</em> planları, kilitli hücreleri ve gerçekleşmiş/devredilmiş/ikame nöbetleri korur); iki ay önceki mutabakatı doğrular. | Taslak veya revizyon matrisinde başlatıldığında. | Birim Sorumlusu / Motor |
| <strong>Revizyon Yaşam Döngüsü, Sürüm Takibi (v1, v2...) &amp; [Revizyon Geçmişi]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Zorunlu Gerekçe &amp; Salt-Okunur Fark</span> | Yayından veya arşivden geri çekilen planları ilk taslaktan ayırmak, yıllık Fiili Hizmet mührünü korumak ve sürüm farklarını denetime sunmak. | Yayından <em>Revizyon</em> durumuna çekişte gerekçe ve yönetici şifresi zorunludur; yıllık Fiili Hizmet mührü kapalı arşivler açılamaz. Sürüm yalnızca yayınlandığında artar; <strong>[Revizyon Geçmişi]</strong> ile sürümler arası fark salt-okunur incelenir ve Excel'e aktarılır. Geçmiş ay revizyonları personeli rahatsız etmeden sessiz yayınlanır. | Yayınlı/arşivli plan revizyona çekildiğinde veya geçmiş incelendiğinde. | Yönetici / Admin |
| <strong>Otomatik Taslak Yedeği, [Yedek Yükle] ve Toplu Aktarım</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Kısıt Doğrulamalı Taslak Kurtarma</span> | Otomatik oluşturma öncesi manuel taslağı korumak ve yedek/Excel yüklemelerinin yayındaki planları ezmesini engellemek. | Yedekten geri yükleme ve toplu Excel nöbet aktarımı yalnızca <em>Taslak</em> planlara izin verir; aktarılan her satır onaylı izin, sağlık kısıtı ve çakışma denetiminden geçirilerek aylık özetlere işlenir. | Dağıtım öncesi, yedek yükleme veya Excel aktarımında. | Sistem Otomatik / Sorumlu |
| <strong>[Çapraz Birimden Doldur] &amp; [Uygun İkame Öner]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Destek Birimi Tamamlama</span> | Birimin dolduramadığı boş günleri uygun diğer birim personelleriyle çakışmasız tamamlamak. | Dolu nöbetlere dokunmadan yalnız boş slotları tarar; adayların kendi birim nöbeti, izni ve dinlenme süresini doğrulayarak yerleştirir. | Boş slot veya ikame ihtiyacında. | Birim Sorumlusu / Yönetici |
| <strong>Manuel Hücre Müdahalesi ve Kural İhlali Onayı</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Denetim İzli İstisna</span> | Zorunlu klinik hallerde yönetici sorumluluğunda kural dışı atama yapabilmek. | İhlalli veya başka birimde çakışmalı personelde onay kutusu işaretlenmeden kayıt engellenir; onaylanan gerekçe plan notlarına mühürlenir. | Hücre çift tıklandığında. | Yetkili Yönetici |
| <strong>[Ay Ortası Plan İptali] ve Arşiv Revizyon Kilidi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Bugün Sınırı, İptal İzi &amp; Şifre Doğrulama</span> | Henüz tutulmamış gelecek nöbetlerin gerçekleşmiş sayılmasını ve diğer birimlerin dönem kilidinin bozulmasını önlemek. | Kesim tarihi bugünü aşamaz ve en fazla 3 gün geriye seçilir; kesim sonrası nöbetler silinmeyip gerekçesiyle <em>İptal</em> işaretlenir, bağlı havuz/devir talepleri kapatılır. Arşivden revizyona açma ise yönetici şifresi ister ve diğer birimlerin Fiili Hizmet dönem kilidini korur. | Acil ay ortası veya arşiv revizyonunda. | Yönetici (Şifre Onaylı) |
| <strong>[Nöbet Adalet Sayacı]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">0,5 / 1,0 / 2,0 Ağırlıklı İzleme</span> | Yıl içindeki hafta sonu, bayram, fazla mesai ve çapraz nöbet dağılımını şeffaf izlemek. | 10 saatten kısa vardiyaları 0,5, 12 saatlik vardiyaları 1,0 ve 24 saatlikleri 2,0 nöbet olarak ağırlıklandırıp saat karşılığıyla listeler. | Yıllık adalet kontrolünde. | Birim Sorumlusu / Yönetici |
| <strong>Tekil Aylık Yayın Bildirimi ve Web Ay Filtresi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400"><strong>[Yayınla]</strong> &amp; Birim Nöbet Çizelgesi</span> | Plan yayınlandığında personelin aynı dönem için onlarca ayrı uyarı almasını önlemek ve Web Portalda seçilen aya göre doğru çizelgeyi göstermek. | Aylık nöbet planı yayınlandığında ilgili birimin her personeline yalnızca dönem ve birim adını içeren tek bir toplu bildirim gönderir; Web Portal Birim Nöbet Çizelgesi ekranında seçili ay filtresine göre kayıtları süzer. | Aylık nöbet listesi yayınlandığında veya portalda ay değiştirildiğinde. | Birim Sorumlusu / Yönetici / Personel |

## Kritik Sahada Yanlış Bilinen Kurallar (Mit Avcısı) {#myth-buster}

:::myth Otomatik Dağıtım Çalıştırıldığında Mevcut Manuel Taslağım Kalıcı Olarak Silinir mi?
### Yanlış Algı
<em>"Günlerce üzerinde uğraştığım taslak çizelgede yanlışlıkla [Otomatik Oluştur] butonuna basarsam tüm manuel düzenlemelerim sonsuza kadar kaybolur."</em>

### Gerçek Sistem Mantığı
<strong>Kesinlikle kaybolmaz.</strong> Dağıtım motoru çalışmaya başlamadan hemen önce sistem mevcut çizelgenin tam bir taslak anlık görüntüsünü otomatik olarak arşivler. Üretilen yeni dağıtımdan memnun kalmazsanız çizelge araç çubuğundaki <strong>[Yedek Yükle]</strong> butonuna tıklayarak saniyeler içinde bir önceki taslağınıza dönebilirsiniz.
:::

## Süreç Akış Şeması {#workflow}

```mermaid
flowchart TB
 subgraph S1 ["1. AŞAMA: HAZIRLIK SİHİRBAZI VE ÖN DENETİM"]
  direction LR
  A(["Yeni Plan Başlatılır"]) --> B["Hazırlık Sihirbazı: İş Günü &amp; 35s/40s Hedef"]
  B --> C{"İki Ay Önceki Devir<br/>Mutabakatı Hazır mı?"}
  C -->|Eksik| D["ENGEL: Önce Mutabakat Kaydedilir"]
  C -->|Hazır| E["Taslak Otomatik Yedeklenir"]
 end

 subgraph S2 ["2. AŞAMA: DAĞITIM MOTORU VE MATRİS DÜZENLEME"]
  direction LR
  F["Arka Plan Dağıtım Motoru &amp; Çapraz Doldurma"] --> G{"Kural İhlali veya<br/>Çapraz Çakışma Var mı?"}
  G -->|Temiz| H["Özet &amp; Adalet Kontrolü"]
  G -->|Var| I["Yönetici Onay Kutusu İşaretlenir"]
  I --> J["Gerekçe Denetim İzine Mühürlenir"]
 end

 subgraph S3 ["3. AŞAMA: YAYINLAMA VE AY ORTASI KISMİ İPTAL"]
  direction LR
  K["Planı Onayla"] --> L(["Çizelge Yayında &amp; Web Portalında"])
  L --> M{"Ay Ortası Revizyon<br/>Gerekli mi?"}
  M -->|Evet| N["Kesim Tarihi (Maks 3 Gün) &amp; 20+ Krk Gerekçe"]
  N --> O(["Geçmiş Korunur, Gelecek Slotlar İptal"])
 end

 E ==> F
 H & J ==> K
```

1. **Hazırlık ve Ön Denetim:** Dönem iş günleri ile 35s/40s hedefleri hesaplanır; iki ay önceki dönemin fazla mesai mutabakatı tamamlanmamışsa otomatik dağıtım başlatılmaz, hazırsa taslak otomatik yedeklenir.
2. **Dağıtım ve Matris Düzenleme:** Arka planda çalışan dağıtım motoru ve çapraz tamamlama aracı slotları doldurur; zorunlu hallerde yönetici onay kutusuyla yapılan istisnalar denetim izine yazılır.
3. **Yayınlama ve Kısmi İptal:** Onaylanan plan Web Portalına yansır; ay ortası krizinde kesim tarihine (en fazla 3 gün geri) kadarki gerçekleşmiş nöbetler korunarak yalnızca gelecek günler iptal edilir.

## Arayüz Ekran Görünümleri {#screenshots}

![Nöbet Planları Listesi Ekranı | Nöbet Yönetimi > Nöbet Planları | Aylık Planlar, Durum Rozetleri & Eylemler | cyan](assets/img/08_nobet_plan_listesi.png)

![Nöbet Planı Hazırlık ve Simülatör Ekranı | Nöbet Planları > Hazırlığa Devam Et | Çalışma Parametreleri, Talepler & Kapasite Simülatörü | amber](assets/img/08_nobet_plan_onizleme.png)

![Çizelge Matrisi ve Hücre Düzenleme Ekranı | Nöbet Planı > Çizelgeyi Düzenle | İnteraktif Çizelge Matrisi, İkame Öner & İhlal Onayı | cyan](assets/img/08_nobet_cizelge_dialog.png)

![Ay Ortası Plan İptali Diyalogu | Yayınlanmış Plan > Ay Ortası Plan İptali | Kesim Tarihi, 3 Gün Sınırı & Yönetici Şifre Doğrulaması | rose](assets/img/08_nobet_plan_iptal_dialog.png)

## Adım Adım İşlem Rehberi {#step-by-step}

### 1. Yeni Nöbet Planı Açma ve Birleşik Hazırlık Simülasyon Ekranı

1. Sol menüden **[Nöbet Yönetimi] &gt; [Nöbet Planları]** sayfasında **[Yeni Plan]** butonuna tıklayın; Yıl, Ay, Birim ve Hizmet Sınıfını seçip **[Kaydet]**'e basın.
2. Açılan **Hazırlık ve Simülasyon** ekranının üst bölümünde çalışma günlerini, izin/kısıt listesini ve kadro kapasitesini (gerekirse **[Çapraz Görevlendirme]** ile destek personel ekleyerek) gözden geçirin.
3. Alt bölümdeki **What-If Simülatörü**'nde bekleyen personel isteklerini, cihaz kesintilerini ve **±10 saat mesai makası daraltma** seçeneğini deneyip **[Simülasyonu Çalıştır]**'a basın; sonucu beğenirseniz **[Plan Taslağını Kaydet]** ile taslağı oluşturun.

### 2. Sabit Atama, Otomatik Dağıtım, Geri Alma ve Sürüm Geçmişi

1. Plan listesinde satırı seçip **[Çizelgeyi Düzenle]** butonuna tıklayın ve çizelge matrisine girin.
2. Dağıtım öncesinde korunmasını istediğiniz kritik atamaları **[Sabit Atama]** ile kilitleyin; ardından **[Otomatik Oluştur]** butonuna basın (kilitli hücreler korunur, yalnızca kilitsiz slotlar doldurulur).
3. Düzenlemelerden memnun kalmazsanız **[Geri Al]** / **[Yinele]** (`Ctrl+Z` / `Ctrl+Y`) ile adımları geri alın veya ilk taslaktaysanız **[Araçlar]** altındaki temizleme seçeneklerini kullanın; ek senaryo denemeleri için araç çubuğundaki **[Hazırlık Simülasyon]** butonunu açın.
4. Hâlâ boş kalan slotlar varsa **[Çapraz Birimden Doldur]** penceresinden destek birimi ve gün kapsamını seçip **[Otomatik Doldur]** butonunu çalıştırın; ardından **[Planı Onayla]** ile çizelgeyi yayınlayın. Yayınlanan planlarda sonradan yapılan revizyonların sürüm farklarını **[Revizyon Geçmişi]** ekranından inceleyip Excel'e aktarabilirsiniz.

### 3. Hücreye Manuel Müdahale, İkame Önerisi ve Kural İhlali Onayı

1. Matriste değiştirmek istediğiniz hücreye çift tıklayın veya araç çubuğundan **[Yeni Kayıt]** / **[Kaydı Düzenle]** butonunu kullanın; diğer birimlerden seçim için **[Diğer Birimlerden Atama Yap]** kutusunu veya uygun aday listesi için **[Uygun İkame Öner]** butonunu kullanın.
2. Seçilen personelde izin, 24 saat dinlenme veya tavan ihlali varsa kırmızı uyarı bloğu açılır; acil zorunluluk halinde yalnızca yetkili yönetici **[Kural ihlallerini onaylıyorum (Denetim izi notlara kaydedilecektir)]** kutusunu işaretleyip **[Kaydet]**'e basabilir.

### 4. Ay Ortasında Kısmi Plan İptali Uygulama ve Adalet Sayacını İzleme

1. Yayındaki planda acil değişiklik gerektiğinde planı açıp **[Ay Ortası Plan İptali]** butonuna tıklayın; bugünden en fazla 3 gün geriye kadar kesim tarihini, en az 20 karakter gerekçeyi ve yönetici şifrenizi girip **[İptal Et ve Taslağa Çek]** butonuna basın.
2. Yıllık dağılım adaletini ve çapraz görev yüklerini incelemek için sol menüden **[Nöbet Adalet Sayacı]** sayfasını açıp gerektiğinde **[Excel'e Aktar]** ile dışa aktarın.

## Sıkça Sorulan Sorular (SSS) {#faq}

:::faq
### Otomatik Oluştur butonuna bastığımda iki ay önceki mutabakat uyarısı neden çıkıyor?
Planlanan aya önceki aylardan devredecek doğru fazla mesai saatlerini yansıtabilmek için sistem iki ay önceki dönemin mutabakatını denetler. O dönemde nöbeti olup <strong>[Fazla Mesai Borç / Alacak Devri]</strong> ekranında kaydedilmemiş personel varsa dağıtım durdurulur; ilgili dönemi kaydedip tekrar deneyin.

### Aynı gün içinde gündüz ve gece vardiyası atandığında sistem neden ihlal vermeyebilir?
Çakışmayan gündüz ve gece vardiyaları birimin günlük izin verilen azami çalışma süresini (örneğin 24 saat) aşmıyorsa dinlenme ihlali oluşmaz. Ancak bayram ve hafta sonu adalet sayacında bu iki vardiya ayrı iki nöbet olarak sayılır ve eşitlik korunur.

### Ay ortasında personel ayrılırsa tüm ayın çizelgesini silmek zorunda mıyım?
Hayır. <strong>[Ay Ortası Plan İptali]</strong> kesim tarihine kadar fiilen tutulmuş tüm nöbetleri ve hak edişleri korur; yalnızca kesim tarihinden ay sonuna kadar olan gelecek slotları iptal ederek revizyon taslağı açar.

### Başka bir birimde aynı ay nöbeti olan personel matriste nasıl fark edilir?
Personelin diğer departmanlarda da nöbeti veya yakın tarihli çakışma riski bulunuyorsa sağ özet tablosunda ve ilgili matris hücresinde sarı/kehribar uyarı vurgusu ile diğer birimin detay ipucu görüntülenir.
:::
