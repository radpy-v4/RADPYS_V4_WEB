---json
{
  "pageTitle": "15. Radyasyon Olay Bildirimi ve DÖF / CAPA (Kök Neden Analizi) — RADPYS v4 Kullanım Kılavuzu",
  "h1": "Olay Bildirimi ve DÖF (CAPA)",
  "lead": "Olay ve ramak kala bildirimlerini kaydeder, atanmış inceleyicinin sonucunu yönetici kararına taşır ve gerekiyorsa DÖF'ü kanıtlarıyla birlikte yönetici onayında sonuçlandırır. NDK bildirimi her olay veya DÖF için zorunlu değildir; zorunlu kayıtların kriterleri mevzuat incelemesi sonrasında belirlenecektir.",
  "overviewId": "overview",
  "badges": [
    {
      "text": "SKS 6.1 & Geçici NDK Takibi",
      "tone": "amber"
    }
  ],
  "readingTime": "6 Dakika",
  "legalNote": "<strong>NDK notu:</strong> Hangi olay ve DÖF'lerin NDK'ya bildirileceği henüz kesinleştirilmemiştir. Zorunlu olarak işaretlenen kayıtlar için şimdilik olay tarihinden itibaren 10 takvim günü kullanılır; bu geçici kurum içi takip süresi mevzuat yorumu değildir."
}
---

## Kısa Reçete: Olay Bildirimi, DÖF Takibi ve Resmi Tutanak {#quick-recipe}

:::recipe Kısa Reçete: Olay Bildirimi, DÖF Takibi ve Resmi Tutanak | 20 SANİYELİK AKIŞ
### 1. İstenen Sonuç | slate
Olayın atanmış sorumlu tarafından incelenmesi, yönetici kararının izlenmesi ve gerekli DÖF'ün kanıtlarıyla tamamlanıp yönetici onayıyla kapatılması.

### 2. Yapılacak İşlem | cyan
Yetkili yönetici yeni olayı doğrudan kapatabilir veya inceleme sorumlusu atayarak incelemeyi başlatır. İnceleme sorumlusu bulguları ve kanıtları yöneticiye gönderir; yönetici olayı kapatabilir, tekrar incelemeye gönderebilir veya bağımsız bir DÖF sorumlusu atayarak DÖF başlatabilir. DÖF sorumlusu en az 50 karakterlik değerlendirmesini canlı sayaç eşliğinde yönetici onayına sunar.

### 3. Sistem Etkisi | emerald
Yönetici kararı, DÖF onayı ve isteğe bağlı kanıtlar işlem geçmişinde saklanır. Son açık DÖF yönetici tarafından onaylanınca olay kapanır ve inceleyici ile bildirimi yapan kişiye sonuç bildirimi gönderilir.

- [metric] Geçici NDK Takibi | Zorunlu işaretlenen kayıtta 10 Takvim Günü | amber
- [metric] Bildirim Sihirbazı | 3 Adım (Anonim Destekli) | cyan
- [metric] DÖF Değerlendirmesi | En Az 50 Karakter | rose
- [metric] Kanıt | Gerekliyse Eklenir; Zorunlu Değildir | emerald
:::

## 5N1K Kural ve Arayüz Çözümleme Tablosu {#5w1h}

*İnceleme sonucu, yönetici kararı, DÖF onayı, isteğe bağlı kanıt ve geçici NDK takip kuralı.*

| NE? (Bileşen / Kontrol) | NEDEN? (Amacı) | NASIL? (Çalışma Mantığı) | NE ZAMAN? (Tetiklenme) | KİM? (Yetkili Rol) |
| --- | --- | --- | --- | --- |
| <strong>3 Adımlı Bildirim &amp; [Anonim Bildirim Yap]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Yeni Olay Bildirimi, Otomatik Liste Dönüşü &amp; Anlık RKS/Birim Bildirimi</span> | Kaza ve ramak kala olaylarını çalışanı çekindirmeden yalnızca ilgili birime kaydetmek, kayıt sonrası listeye dönmek ve ilgili sorumlu/RKS'yi gecikmeden haberdar etmek. | Tarih, birim, şiddet, kategori, alt detay ve kök nedenleri toplar; ek açıklamayı yalnızca açıklama gerektiren seçeneğe yazar, anonim işaretlenirse kimliği gizler, kokpit/raporlarda yalnızca yetkili birim kapsamını gösterir, kayıt tamamlandığında veya onaylandığında yönetici, ilgili birim sorumlusu ve aktif RGS/RKS görevlilerine anlık bildirim göndererek kullanıcıyı doğrudan olay listesi sekmesine döndürür. | Olay veya ramak kala anında / onayında. | Tüm Personel |
| <strong>NDK Takip Süresi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">72 Saat Acil &amp; 10 Gün İnceleme Ayrımı</span> | Açık kaynak kazaları ile rutin inceleme/dozimetre anormalliklerinin bildirim sürelerini karıştırmamak. | Açık kaynak kazalarında <strong>72 saat</strong> acil bildirim süresi uygulanırken, dozimetre anormallikleri ve gerekli işaretlenen inceleme kayıtları için <strong>10 günlük</strong> RD.F43/kurum içi takip süresi ayrı izlenir; tüm olaylar otomatik zorunlu sayılmaz. | Bir kayıt NDK bildirimi gerekli olarak işaretlendiğinde. | Yetkili Yönetici / RKS |
| <strong>Yönetici ve Sorumlu Ekranları (2 Sekmeli Olay Dosyası &amp; Standart Saha Kontrolleri)</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">1. Özet ve İnceleme, 2. Süreç Tarihçesi</span> | Her kullanıcının olay inceleme, kategoriye özel saha kontrolü, tarihçe görüntüleme ve bağlı DÖF geçişlerini karmaşa olmadan yürütmesini sağlamak. | Yetkili yönetici yeni olayı <strong>[İnceleme Gerektirmiyor — Olayı Kapat]</strong> ile doğrudan kapatabilir veya <strong>[Sorumlu Ata ve İncelemeyi Başlat]</strong> ile inceleme açabilir. İnceleyici; acil güvenlik önlemi, kayıt doğrulama ve olay kategorisine göre otomatik gelen 3 standart saha kontrolünü (<em>Uygun / Uygun Değil / Kapsam Dışı</em>) doldurarak inceleme özetini gönderir; bu bulgular dosya kapatıldıktan sonra da özet kartında kalıcı görünür. Yönetici sonuç geldiğinde <strong>[Olayı Kapat ve Tamamla]</strong>, <strong>[Tekrar İncelemeye Gönder]</strong> veya <strong>[DÖF Başlat]</strong> kararlarından birini verir. | Bildirim açıldığında, inceleme veya DÖF kararı verildiğinde. | Yetkili Yönetici / Atanmış İnceleyici |
| <strong>Bağımsız DÖF İşlemi Penceresi, Yapısal DÖF Kontrolleri &amp; Kapalı Olaya İleri DÖF</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">En Az 50 Karakter, Doğrulama Koşulu &amp; Yeni DÖF Başlatma</span> | DÖF faaliyetini olay incelemesinden ayrı odaklı bir pencerede yürütmek, kapalı olaylara gerektiğinde olay numarasıyla ilişkili ileri düzey DÖF açabilmek ve onaysız kapanışı önlemek. | Yönetici <strong>[Yeni DÖF Başlat]</strong> penceresinden dilediği aktif personeli DÖF sorumlusu seçer ve isterse <strong>Doğrulama Koşulu</strong> tanımlar; kapatılmış olaylara da <strong>[İleri Düzey DÖF Başlat]</strong> ile ilişkili DÖF açılabilir. DÖF sorumlusu <strong>[DÖF İşlemini Aç]</strong> penceresinden (veya Web Portal Saha Kokpiti'nden) yapısal DÖF kontrol maddelerini doldurur, kanıt ekler ve canlı karakter sayacı eşliğinde en az 50 karakterlik değerlendirmeyi yönetici onayına gönderir. Yönetici <strong>[Onayla]</strong>, <strong>[Geri Gönder]</strong> veya <strong>[Onayla ve Yeni DÖF]</strong> kararı verir; tamamlanan DÖF bulguları salt-okunur olarak korunur. | DÖF başlatıldığında ve sonuçlandırıldığında. | Atanmış DÖF Sorumlusu / Yetkili Yönetici |
| <strong>İsteğe Bağlı Kanıt &amp; Kapalı DÖF Kilidi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Belge veya Fotoğraf</span> | İnceleme veya DÖF sonucunu destekleyen kanıtı gerektiğinde olay kaydıyla ilişkilendirmek, tamamlanmış DÖF kayıtlarının denetim bütünlüğünü korumak. | Kanıt zorunlu değildir. Bildiren, inceleyici, DÖF sorumlusu veya yönetici süreç devam ederken belge ya da fotoğraf ekleyebilir; dosya şifreli evrak kasasında tutulur. Tamamlanmış veya iptal edilmiş DÖF kayıtlarına sonradan yeni kanıt eklenemez. | Sonuç hazırlanırken veya yönetici kapanış kararı vermeden önce. | Bildiren / İnceleyici / DÖF Sorumlusu / Yönetici |
| <strong>[Resmi Tutanağı Yazdır / PDF]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Standart Kurumsal Olay &amp; DÖF Tutanağı</span> | İnceleme ve kapanış sonuçlarını diğer tüm kurumsal evraklarla aynı standart PDF düzeninde sunmak. | Olay inceleme ve DÖF kapatma bilgilerini kurum antetli standart PDF tutanak düzeniyle üretir ve önizleme penceresinde açar; NDK bildirimi zorunluluğu ve yasal süre bu çıktıdan bağımsız değerlendirilir. | İnceleme ve DÖF kapanışı sonrasında. | Yetkili Kullanıcı |
| <strong>DÖF Sorumlusu ve Sonuç Bildirimi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Olay &amp; DÖF İş Akışı</span> | DÖF çalışmasının atanmış bağımsız sorumlu tarafından yürütülmesini ve karar sonucunun ilgililere ulaşmasını sağlamak. | Yönetici DÖF açarken inceleme sorumlusundan farklı bir personeli DÖF sorumlusu olarak atayabilir. Yönetici nihai kapanış kararını verdikten sonra inceleyiciye ve bildirimi yapan kişiye sonuç bildirimi gönderilir. | DÖF açılıp yönetici tarafından sonuçlandırıldığında. | Atanmış İnceleyici / DÖF Sorumlusu / Yetkili Yönetici |

## Kritik Sahada Yanlış Bilinen Kurallar (Mit Avcısı) {#myth-buster}

:::myth Her Olay NDK'ya Bildirilir mi ve DÖF Kanıtı Zorunlu mudur?
### Yanlış Algı
<em>"Her olay ve DÖF NDK'ya bildirilmelidir; ayrıca DÖF'ü kapatmak için mutlaka kanıt yüklenmelidir."</em>

### Gerçek Sistem Mantığı
<strong>Bu iki kural da geçerli değildir.</strong> NDK'ya bildirim kriterleri mevzuat incelemesi sonrasında tanımlanacaktır; şimdilik yalnızca NDK bildirimi gerekli olarak işaretlenen kayıtlarda olay tarihinden başlayan 10 takvim günlük geçici kurum içi takip süresi kullanılır. Kanıt zorunlu değildir; gerekiyorsa belge veya fotoğraf eklenebilir. DÖF ise yönetici onayı olmadan kapanmaz.
:::

## Süreç Akış Şeması {#workflow}

```mermaid
flowchart TB
 subgraph S1 ["1. AŞAMA: BİLDİRİM VE İNCELEME"]
  direction LR
  A(["Masaüstü veya Web Bildirimi"]) --> B["Olay tarihi ve bildirim bilgileri kaydedilir"]
  B --> C["Atanmış inceleyici sonucu yöneticiye gönderir"]
 end

 subgraph S2 ["2. AŞAMA: YÖNETİCİ KARARI VE DÖF"]
  direction LR
  D{"Yönetici kararı"}
  D -->|Düzeltme / ek inceleme| E["İnceleyiciye geri gönderilir"]
  D -->|DÖF aç| F["Sorumlu araştırmayı tamamlar ve sonucu gönderir"]
  D -->|DÖF gerekmiyor| G["Yönetici olayı kapatır"]
 end

 subgraph S3 ["3. AŞAMA: DÖF ONAYI VE BİLDİRİM"]
  direction LR
  F --> H{"Yönetici onayı"}
  H -->|Düzeltme gerekli| E
  H -->|Onayla| I["Açık DÖF kalmadıysa olay kapanır"]
  I --> J(["İnceleyiciye ve bildirene sonuç bildirimi"])
 end

 C ==> D
```

1. **Bildirim ve inceleme:** Olay tarihi başlangıç kabul edilir; atanmış inceleyici bulgularını tamamlayıp sonucu yöneticiye gönderir.
2. **Yönetici kararı:** Yönetici düzeltme/ek inceleme isteyebilir, DÖF açabilir veya DÖF gerekmiyorsa olayı kapatabilir. Geri gönderme gerekçesi zorunludur.
3. **DÖF onayı ve sonuç:** Sorumlu en az 50 karakterlik değerlendirmeyi gönderir; kanıt varsa ekler. Yönetici onaylar veya gerekçeyle geri gönderir. Son DÖF onaylandığında olay kapanır ve inceleyici ile bildirene sonuç bildirimi gider.

## Arayüz Ekran Görünümleri {#screenshots}

![Olay Bildirimi ve DÖF Yönetimi Ana Ekranı | Kalite > Olay Bildirimi ve DÖF (CAPA) Yönetimi | Ana Liste ve DÖF Takibi | rose](assets/img/15_1_olay_bildirim_ve_dof_yonetimi_ana_ekran.png)

![Olay İnceleme Penceresi | Olay Bildirimi > İnceleme ve DÖF Yönetimi | Olay Bilgileri | cyan](assets/img/15_2_1_olay_inceleme_ve_dof_dialog.png)

![İnceleme Sorumlusu ve NDK Takibi | Olay Bildirimi > İnceleme ve DÖF Yönetimi | Atama ve Geçici Takip | amber](assets/img/15_2_2_olay_inceleme_ve_dof_dialog.png)

![DÖF ve Olay Kapanış Bilgileri | Olay Bildirimi > İnceleme ve DÖF Yönetimi | DÖF Sonucu ve Kapanış | emerald](assets/img/15_2_3_olay_inceleme_ve_dof_dialog.png)

## Adım Adım İşlem Rehberi {#step-by-step}

### 1. Yeni Olay Bildirimi Oluşturma ve Anonim Seçenek

1. **[Olay Bildirimi ve DÖF (CAPA) Yönetimi]** ekranında **Yeni Olay Bildirimi** sekmesine geçin.
2. **1. Adım: Olay Temel Bilgileri** bölümünde tarih, birim (gerekirse **[Diğer (Serbest Yaz)]**), olay sonucu ve bildireni seçin (kimliğinizi gizlemek için **[Anonim Bildirim Yap]** veya e-posta dönüşü için **[Geri Bildirim İstiyorum]** işaretleyebilirsiniz).
3. **[İleri]** butonlarıyla **2. Adım: Olay Sınıflandırması** (kategori, alt detaylar, olası kök nedenler) ve **3. Adım: Açıklamalar ve Öneriler** alanlarını doldurup **[Gönder / Olayı Bildir]** butonuna basın.

### 2. İnceleme Sonucunu Gönderme, Yönetici Kararı ve DÖF Süreci

1. Olay bildirimleri tablosunda her kaydın güncel adımı **Aşama** sütununda görünür. Yönetici olayı açtığında inceleme gerektirmeyen durumlarda **[İnceleme Gerektirmiyor — Olayı Kapat]** ile doğrudan kapatabilir veya inceleme sorumlusunu seçip **[Sorumlu Ata ve İncelemeyi Başlat]** düğmesine basar.
2. Atanmış inceleyici masaüstünde **1. Özet ve İnceleme** sekmesinde veya Web Portal **Olay İnceleme & DÖF Takip** kokpitinde **Standart Saha İnceleme Kontrolleri** (acil güvenlik, kayıt doğrulama ve kategoriye özel 3 kontrol maddesi) ile özetini doldurur, gerekliyse kanıt ekler ve **[İnceleme Sonucunu Yöneticiye Gönder]** düğmesine basar. Yönetici geri gönderirse gerekçe hem inceleme alanında hem **2. Süreç Tarihçesi** sekmesinde görünür.
3. Yönetici inceleme sonucuna göre **[Olayı Kapat ve Tamamla]**, **[Tekrar İncelemeye Gönder]** veya **[DÖF Başlat]** kararlarından birini verir. DÖF başlatıldığında açılan **Yeni DÖF Başlat** penceresinden dilediği aktif personeli DÖF sorumlusu seçer ve isterse **Doğrulama Koşulu** belirtir; kapatılmış olaylarda da **[İleri Düzey DÖF Başlat]** ile olay numarasıyla ilişkili yeni DÖF açılabilir.
4. Atanmış DÖF sorumlusu Olay Dosyası üzerindeki özet satırından **[DÖF İşlemini Aç]** (veya DÖF Yönetimi listesinden **[Detayı Gör]**) ile açılan **DÖF İşlemi** penceresinde yapısal DÖF kontrol maddelerini doldurur, aktif DÖF'e kanıt ekleyebilir ve canlı karakter sayacı eşliğinde en az 50 karakterlik değerlendirmesini **[DÖF Sonucunu Yönetici Onayına Gönder]** ile iletir. Yönetici **[Onayla ve Olayı Kapat]** (kapalı olayda **[Onayla]**), **[Geri Gönder]** veya **[Onayla ve Yeni DÖF]** kararı verir; tamamlanmış/iptal edilmiş DÖF kayıtlarına sonradan kanıt eklenemez.

### 3. Sonuç bildirimi ve NDK takibi

1. Yönetici olay veya DÖF hakkında nihai kararı verdikten sonra inceleyiciye ve bildirimi yapan kişiye sonuç bildirimi gönderilir.
2. NDK bildirimi her olay veya DÖF için zorunlu değildir. Zorunlu bildirim kriterleri mevzuat incelemesi sonrasında tanımlanacaktır; şimdilik NDK bildirimi gerekli olarak işaretlenen kayıtlarda olay tarihinden itibaren 10 takvim günlük geçici takip süresi kullanılır.

## Sıkça Sorulan Sorular (SSS) {#faq}

:::faq
### Anonim yapılan bildirimler resmi SKS denetimlerinde geçerli sayılır mı?
<strong>Evet.</strong> Sağlık Bakanlığı SKS 6.1 ve kurumsal güvenlik kültürü ilkeleri uyarınca personelin kimliğini gizleyerek yaptığı ramak kala ve olay bildirimleri tamamen geçerlidir ve normal bildirimlerle aynı inceleme ve DÖF sürecine alınır.

### Açık DÖF varken bir olayı acilen kapatmam gerekirse ne yapmalıyım?
Açık DÖF faaliyeti varken olayın kapatılması emniyet kilidiyle engellenir. Bir faaliyet artık uygulanamayacak veya mükerrer durumdaysa ilgili DÖF satırı gerekçesiyle iptal edilmeli ya da tamamlandı olarak kapatılmalı, ardından olay dosyası kapatılmalıdır.

### Olaydan açılan cihaz arıza kaydı teknik servise resmi iş emri gönderir mi?
Hayır. Bu bağlantı yalnızca kurum içinde olay-arıza ilişkisini ve istatistiklerini izlemek içindir; harici bakım veya teknik servis firmasına resmi çağrı göndermez. Teknik servis ve arıza takibi Cihaz Arıza, Bakım ve QC modülünden yürütülür.

### NDK bildirimi her olay ve DÖF için zorunlu mudur?
Hayır. Hangi olay ve DÖF'lerin NDK'ya bildirilmesinin zorunlu olduğu mevzuat incelemesi sonrasında belirlenecektir. Şimdilik yalnızca gerekli olarak işaretlenen kayıtlar için olay tarihinden başlayan 10 takvim günlük geçici kurum içi takip süresi uygulanır; bu süre mevzuat kuralı olarak değerlendirilmemelidir.

### İnceleme ve DÖF kararını kim verir?
Atanmış inceleyici olay bulgularını ve gerekiyorsa DÖF araştırma sonucunu yöneticiye gönderir. Yönetici düzeltme/ek inceleme isteyebilir, DÖF açabilir veya DÖF gerekmiyorsa olayı kapatabilir; DÖF sonucu da yönetici onayıyla tamamlanır.

### DÖF kapatılırken kanıt yüklemek zorunlu mudur?
Hayır. Kanıt zorunlu değildir. İnceleyici, bildirimi yapan kişi veya yönetici gerekiyorsa kapanıştan önce belge ya da fotoğraf ekleyebilir.

### DÖF sonucu için asgari değerlendirme uzunluğu nedir?
DÖF araştırma sorumlusu faaliyetin nasıl sonuçlandığını en az 50 karakterle açıklamalıdır. Yönetici onaylamadan DÖF ve buna bağlı olay kapanmaz.
:::
