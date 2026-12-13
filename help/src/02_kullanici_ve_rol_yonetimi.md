---json
{
  "pageTitle": "02. Kullanıcı, Rol ve Birim Sorumluluk Yönetimi (RBAC) — RADPYS v4 Kullanım Kılavuzu",
  "h1": "Kullanıcı ve Rol Yönetimi",
  "lead": "Rol Tabanlı Erişim Kontrolü (RBAC v2); 8 standart hastane rolü, 3 net veri kapsamı (Kendisi, Birim, Tümü), modül bazlı ikili onay şalteri, KVKK klinik sağlık verisi koruması, masaüstü giriş kapısı ve personelin ana rolünü değiştirmeyen süreli birim sorumluluğu ile saha görev tahsisini yönetmenizi sağlar.",
  "overviewId": "overview",
  "badges": [
    {
      "text": "SKS 6.1, KVKK 6698 & Bilgi Güvenliği Uyumlu",
      "tone": "emerald"
    }
  ],
  "readingTime": "5 Dakika",
  "legalNote": "<strong>Yasal Güvence:</strong> Kullanıcılar, roller ve geçmiş görevlendirmeler hiçbir zaman denetim izinden silinmez; özel nitelikli klinik sağlık bulguları KVKK 6698 Madde 6 kapsamında yalnızca İşyeri Hekimi ve ilgili çalışanın kendisine açık tutulur."
}
---

## Kısa Reçete: Yeni Kullanıcı Açma ve Süreli Birim / Saha Görevi Atama {#quick-recipe}

:::recipe Kısa Reçete: Yeni Kullanıcı Açma ve Süreli Birim / Saha Görevi Atama | 20 SANİYELİK AKIŞ

### 1. İstenen Sonuç | slate

Yeni başlayan personele sağlık özlük kartıyla bağlantılı kullanıcı hesabı tanımlamak ve ana rolünü değiştirmeden süreli birim sorumluluğu veya saha görevleri belirlemek.

### 2. Yapılacak İşlem | cyan

<strong>[Kullanıcı İşlemleri]</strong> sekmesinde <strong>[Yeni Kullanıcı]</strong> butonuna basıp rol (standart personel için <strong>Kullanıcı</strong>) ve <strong>[Personel Bağlantısı]</strong> seçimini kaydedin. Ardından <strong>[Birim Sorumlulukları]</strong> sekmesinden departmanı seçip başlangıç-bitiş tarihi ve gerekçeyle <strong>[Sorumluyu Değiştir]</strong> veya <strong>[Görev Ata]</strong> butonunu kullanın.

### 3. Sistem Etkisi | emerald

Kullanıcının ana rolü bozulmadan birim veya saha görevi yetkileri birleşir; birim sorumlusu atanan personel masaüstü uygulamasına da erişebilirken standart kullanıcılar yalnızca Web Portal üzerinden kendi self-servis işlemlerini yürütür. Süre dolduğunda görev yetkisi otomatik sona erer.

- [metric] Erişim Modeli | 8 Rol & 3 Kapsam | cyan
- [metric] Yetkili Rol | Sistem Yöneticisi | slate
- [metric] Şifre Kuralı | Min. 8 Karakter | amber
- [metric] Platform | Masaüstü & Web Portal | emerald
:::

## 5N1K Kural ve Arayüz Çözümleme Tablosu {#5w1h}

*Kullanıcı yönetimi, rol yetki matrisi, süreli görevlendirme ve KVKK güvenlik kilitlerinin operasyonel kuralları.*

| NE? (Bileşen / Kontrol) | NEDEN? (Amacı) | NASIL? (Çalışma Mantığı) | NE ZAMAN? (Tetiklenme) | KİM? (Yetkili Rol) |
| --- | --- | --- | --- | --- |
| <strong>8 Standart Hastane Rolü</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">[Roller ve Yetkiler] Listesi</span> | Hastane görev dağılımını sade ve tutarlı hale getirmek. | Admin, Yönetici, RKS, İşyeri Hekimi, Birim Sorumlusu, Kalite ve Eğitim Sorumlusu, İzleyici ve Kullanıcı rolleri sistem temel rolü olarak korunur; adları değiştirilemez ve silinemez. | Rol listesi açıldığında veya düzenlendiğinde. | Sistem Yöneticisi |
| <strong>[Masaüstü Uygulamasına Giriş Yapabilir]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Rol Formu Giriş Şalteri</span> | Standart çalışanları yalnızca Web Portal self-servis akışında tutmak. | İşaretli olmayan roller Masaüstü uygulamasına giriş yapamaz; ancak aktif Birim Sorumluluğu atanan personel görev süresince Masaüstü ekranlarına da erişebilir. | Masaüstü oturum açılışı sırasında. | Sistem Yöneticisi / Giriş Kilidi |
| <strong>[Özel Nitelikli Klinik Sağlık Verilerini Görebilir]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">KVKK Sağlık Verisi Şalteri</span> | Tanı, tetkik ve muayene bulgularını yetkisiz yöneticilerden gizlemek. | Yalnızca İşyeri Hekimi rolünde (ve çalışanın kendi kaydında) açıktır; Admin, Yönetici, RKS ve Birim Sorumlusu yalnızca <em>Uygun / Kısıtlı / Takip</em> durumunu görür. Bu ayarı yalnızca Admin değiştirebilir. | Sağlık muayenesi veya personel sağlık özeti açıldığında. | Admin / İşyeri Hekimi |
| <strong>[Onaya Tabi] ve [Onaylayabilir] Şalterleri</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Modül Yetki Matrisi</span> | Yaptığı iş onaya düşen roller ile başkasını onaylayabilen rolleri kesin olarak ayırmak. | Modül bazında bağımsız işaretlenir; kapalı modülde (Okuma kapalıyken) her iki onay kutusu otomatik sıfırlanır. Hiçbir kullanıcı kendi oluşturduğu veya kendisine ait talebi onaylayamaz. | Modül yetki matrisi kaydedilirken ve onay işlemi yapılırken. | Sistem Yöneticisi / Onay Amiri |
| <strong>3 Net Veri Kapsamı</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Kendisi / Birim / Tümü</span> | Modül bazında kullanıcının göreceği kayıt sınırını belirsizliğe yer bırakmadan belirlemek. | Her açık modül için yalnızca <strong>[Kendisi]</strong> (kendi sicili), <strong>[Birim]</strong> (sorumlu olduğu departman ve alt birimleri) veya <strong>[Tümü]</strong> (tüm kurum) seçilir. | Modül yetkisi yapılandırılırken. | Sistem Yöneticisi |
| <strong>Süreli ve Gerekçeli Birim / Saha Görevleri</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">[Birim Sorumlulukları] & Görev Özeti</span> | Ana rolü değiştirmeden ve eski yetkiyi kaybetmeden geçici sorumluluk vermek. | Başlangıç-bitiş tarihi (veya süresiz) ile zorunlu gerekçe girilerek Birim Sorumlusu veya 5 saha görevi (RKE, Cihaz, Ortam Dozu, Dozimetre, Eğitim) atanır. Birim Sorumlusu kendi biriminde, RKE/Cihaz vb. saha görevlisi ise yalnızca görevlendirildiği birimde o modülü yönetir. | Görev atama penceresinden kaydedildiğinde. | Sistem Yöneticisi / Birim Sorumlusu |
| <strong>Öz-Yetki Yükseltme ve Admin Koruma Kilidi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Rol ve Kullanıcı Güvenlik Kalkanı</span> | Yetkili kullanıcıların kendi rolünü yükseltmesini veya Admin hesabına müdahalesini engellemek. | Admin dışı roller Admin rolünü kopyalayamaz, kendi bağlı rolünün yetki matrisini değiştiremez, Admin hesaplarını düzenleyemez/pasife alamaz ve tüm yetki değişiklikleri denetim izine yazılır. | Rol matrisi veya kullanıcı düzenleme kaydedilirken. | Sistem Kilidi / Admin |
| <strong>[Personel Bağlantısı] & Pasif Bağ Koruması</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Kullanıcı Formu Açılır Kutusu</span> | Giriş hesabını sağlık personelinin özlük siciliyle eşleştirmek ve geçmiş kaydı korumak. | Bağlantı kurulmazsa hesap nöbet, izin ve dozimetre listelerinde görünmez; işten ayrılmış personele bağlı hesap düzenlenirken mevcut personel bağı korunur. | Kullanıcı oluşturulurken veya güncellenirken. | Sistem Yöneticisi |
| <strong>Yönetici Sudo 3 Hatalı Deneme Kilidi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">İkinci Parola Doğrulama Penceresi</span> | Yetki değişikliği sırasında parolanın deneme-yanılma ile tahmin edilmesini önlemek. | Kritik işlemlerde art arda 3 kez yanlış parola girildiğinde işlem 5 dakika kilitlenir ve denetim izine yetkisiz girişim kaydedilir. | Sudo parolası 3 kez hatalı girildiğinde. | Sistem Yöneticisi / Güvenlik Kilidi |

## Kritik Sahada Yanlış Bilinen Kurallar (Mit Avcısı) {#myth-buster}

:::myth Birim Sorumlusu Yaptığım Personelin Ana Rolü Değişir mi, Görevi Bitince Eski Rolünü Kaybeder mi?

### Yanlış Algı

<em>"RKS veya Kullanıcı rolündeki bir personeli Tomografi Birim Sorumlusu yaptığımda ana rolü değişir; görevi sonlandırdığımda eski rolünü yeniden bulup geri vermem gerekir."</em>

### Gerçek Sistem Mantığı

<strong>Ana rol hiçbir zaman değişmez.</strong> Birim Sorumluluğu ve saha görevleri kişinin temel rolünün üzerine süreli bir katman olarak eklenir. Görev süresi dolduğunda veya görev sonlandırıldığında personel kendiliğinden önceki temel rolünün (örneğin RKS veya Kullanıcı) sınırlarına geri döner.
:::

## Süreç Akış Şeması {#workflow}

```mermaid
flowchart TB
 subgraph S1 ["1. AŞAMA: KATMANLI YETKİ BİRLEŞİMİ"]
  direction LR
  A(["Kullanıcı Oturum Açar"]) --> B["Temel Rol Yetkileri Okunur"]
  B --> C{"Aktif ve Süresi Geçmemiş<br/>Birim / Saha Görevi Var mı?"}
  C -->|Evet| D["Temel Rol + Birim Sorumluluğu + Saha Görevi Birleşir"]
  C -->|Hayır| E["Yalnızca Temel Rol Uygulanır"]
 end

 subgraph S2 ["2. AŞAMA: KANAL, KAPSAM VE KVKK FİLTRESİ"]
  direction LR
  F{"Masaüstü Giriş İzni veya<br/>Aktif Birim Sorumluluğu Var mı?"} -->|Hayır| G["Yalnızca Web Portal Self-Servis Açılır"]
  F -->|Evet| H["Masaüstü ve Web Kokpitleri Açılır"]
  H --> I["Kapsam (Kendisi/Birim/Tümü) + KVKK Klinik Maskeleme Uygulanır"]
 end

 subgraph S3 ["3. AŞAMA: MODÜL BAZLI ONAY VE ÖZ-ONAY ENGELİ"]
  direction LR
  J{"İşlem Yapılan Modülde<br/>Onaya Tabi Açık mı?"} -->|Evet| K["Merkezi Onay Kuyruğuna Düşer (Kendi Kaydını Onaylayamaz)"]
  J -->|Hayır| L(["Değişiklik Anında Kaydedilir"])
 end

 D & E ==> F
 G & I ==> J
```

1. **Katmanlı Yetki Birleşimi:** Kullanıcı oturum açtığında temel rol matrisi ile aktif ve süresi dolmamış birim sorumluluğu ve saha görevi katmanları birleştirilir; yetki değiştiğinde önbellek sürüm sayacıyla tüm ekranlarda anında yenilenir.
2. **Kanal, Kapsam ve KVKK Filtresi:** Masaüstü giriş izni olmayan standart personel yalnızca Web Portal üzerinden işlem yapar; sağlık bulguları ise yalnızca İşyeri Hekimi ve kişinin kendisine açık tutulur.
3. **Modül Bazlı Onay ve Öz-Onay Engeli:** İşlemin onaya düşüp düşmeyeceği ve kullanıcının başka talepleri onaylayıp onaylayamayacağı modül bazında belirlenir; hiç kimse kendi oluşturduğu talebi onaylayamaz.

## Arayüz Ekran Görünümleri {#screenshots}

![Kullanıcı İşlemleri ve Birim/Görev Özeti | Yönetici Paneli > Kullanıcı ve Rol Yönetimi > Kullanıcı İşlemleri | Kullanıcı & Görev Özeti | cyan](assets/img/02_kullanici_yonetim_page.png)

![Roller ve Modül Yetkileri Matrisi | Yönetici Paneli > Kullanıcı ve Rol Yönetimi > Roller ve Yetkiler | Modül Yetki & Kapsam Matrisi | cyan](assets/img/02_modul_yetkileri_page.png)

## Adım Adım İşlem Rehberi {#step-by-step}

### 1. Kullanıcı Hesabı Kilit Açma ve Birim/Görev Özetini İnceleme

1. **[Kullanıcı ve Rol Yönetimi] > [Kullanıcı İşlemleri]** sekmesinden arama kutusu veya durum/rol filtreleriyle ilgili kullanıcıyı bulun.
2. Hatalı şifre denemesiyle bloke olmuş bir kullanıcıyı seçip araç çubuğundaki **[Kilidi Kaldır]** butonuna basarak hesabı anında açın.
3. Seçili kullanıcının sağ panelindeki **[Birim / Görev Özeti]** görünümünden aktif birim sorumluluklarını, süreli saha görevlerini ve temel rolünü tek bakışta kontrol edin.

### 2. Rol Oluşturma, Şalter Ayarları ve Modül Matrisi Düzenleme

1. **[Roller ve Yetkiler]** sekmesine geçin; yeni rol oluşturmak için **[Yeni Rol Ekle]** butonunu, mevcut bir rolden türetmek için **[İşlemler] > [Rolü Kopyala]** seçeneğini kullanın (Admin rolü yalnızca Admin tarafından kopyalanabilir).
2. Rol formunda **[Masaüstü Uygulamasına Giriş Yapabilir]** ve **[Özel Nitelikli Klinik Sağlık Verilerini Görebilir]** seçeneklerini rolün görev tanımına göre belirleyin.
3. Sağdaki modül yetki tablosunda her modül için **Okuma, Yazma, Güncelleme, Silme**, **[Onaya Tabi]**, **[Onaylayabilir]** kutularını ve **[Kendisi] / [Birim] / [Tümü]** kapsamını seçip **[Kaydet]** butonuna basın; iki rol arasındaki farkları **[Karşılaştır]** ile inceleyin.

### 3. Süreli Birim Sorumlusu ve Saha Görev Tahsisi Yapma

1. **[Birim Sorumlulukları]** sekmesinde sol listeden ilgili departmanı seçin (dilerseniz **[Sadece Yöneticiler]** filtresini kullanın).
2. Departmanın asli amirini belirlemek için sağ listeden personeli seçip **[Sorumluyu Değiştir]** butonuna tıklayın; başlangıç-bitiş tarihi ve atama gerekçesini girerek kaydedin.
3. RKE Muayene, Cihaz Bakım/Arıza, Ortam Dozu, Dozimetre veya Eğitim saha görevlerini iş yükünü paylaşacak personellere süreli ve gerekçeli olarak atamak için **[Görev Ata]** butonunu kullanın; süresi dolmadan geri almak için **[Görevi Kaldır]** butonuna basın.

## Sıkça Sorulan Sorular (SSS) {#faq}

:::faq

### Standart Kullanıcı rolündeki personel Masaüstü uygulamasına neden giriş yapamıyor?

Güvenlik ve kullanım kolaylığı gereği standart çalışanlar (<strong>Kullanıcı</strong> rolü) yalnızca <strong>Web Portal</strong> üzerinden kendi izin, nöbet devri, eğitim ve olay bildirimi işlemlerini yürütür. Masaüstü uygulaması yalnızca yönetim/uzman rolleri ve aktif <strong>Birim Sorumlusu</strong> ataması bulunan personele açıktır.

### Birim Sorumlusu kendi izin talebini veya kendi birimiyle ilgili kendi açtığı kaydı onaylayabilir mi?

<strong>Hayır.</strong> Sistem çapraz denetim (görevler ayrılığı) ilkesi gereği hiç kimsenin kendi oluşturduğu veya şahsına ait bir talebi onaylamasına izin vermez. Bu talepler otomatik olarak bir üst onaylayıcıya (Bölüm Yöneticisi veya yedek onaylayıcıya) yönlendirilir.

### Sağlık muayenesi ekranında Admin veya Yönetici neden tanı ve klinik bulguları göremiyor?

6698 sayılı KVKK kapsamında klinik tanı ve muayene bulguları özel nitelikli kişisel sağlık verisidir. Bu veriler yalnızca <strong>İşyeri Hekimi</strong> rolüne ve çalışanın kendi hesabına açık tutulur; diğer yönetici ve RKS rolleri yalnızca operasyonel uygunluk durumunu görür.
:::
