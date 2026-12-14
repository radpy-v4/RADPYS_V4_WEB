---json
{
  "pageTitle": "17. Hizmet İçi Eğitim, LMS Eğitim Portalı ve Online Sınav — RADPYS v4 Kullanım Kılavuzu",
  "h1": "Hizmet İçi Eğitim ve Online Sınav Yönetimi",
  "lead": "SKS 6.1 ve 19.02.2025 / 32818 sayılı Radyasyondan Korunma Eğitimlerine İlişkin Yönetmelik ile NDK RSGD-KLV-014 talimatları (TL.RAD.01–TL.RAD.11) kapsamındaki yıllık zorunlu eğitim kataloğunu, toplu personel atamalarını, görselli soru havuzunu, dinamik karıştırmalı online sınavı, 15 gün erken uyarısını ve Kurumsal Uyum Matrisini yönetmenizi sağlar.",
  "overviewId": "overview",
  "badges": [
    {
      "text": "SKS 6.1 & 32818 Yön. Uyumlu",
      "tone": "purple"
    }
  ],
  "readingTime": "6 Dakika",
  "legalNote": "<strong>Denetim İlkesi:</strong> Kurumsal Zorunlu Eğitim olarak işaretlenen eğitimleri henüz hiç almamış aktif çalışanlar Uyum Matrisinde mor rozetle (Hiç Alınmamış) gösterilir ve genel uyum oranını doğrudan düşürür; 15 gün kalan eğitimler için günlük tekrar korumalı otomatik hatırlatma gönderilir."
}
---

## Kısa Reçete: Eğitim Kataloğu, Atama, Online Sınav ve Uyum Matrisi {#quick-recipe}

:::recipe Kısa Reçete: Eğitim Kataloğu, Atama, Online Sınav ve Uyum Matrisi | 20 SANİYELİK AKIŞ
### 1. İstenen Sonuç | slate
Yıllık zorunlu radyasyon güvenliği eğitimlerinin ve NDK talimatlarının personele atanması, Web Portalından izlenip online sınavla tescillenmesi ve SKS Uyum Matrisinin hazır tutulması.

### 2. Yapılacak İşlem | cyan
<strong>Eğitim Kataloğu</strong> sekmesinden materyali, geçerlilik süresini ve sınav barajını kaydedin; <strong>Sınav Soruları Havuzu</strong>'ndan soruları ekleyin (veya <strong>[Excel'den Soru Yükle]</strong>); <strong>Eğitim Atamaları</strong>'nda personeli seçip <strong>[Seçilen Personele Ata]</strong> butonuna basın ve <strong>Uyum ve Denetim Raporu</strong>'ndan <strong>[Excel Raporu]</strong> alın.

### 3. Sistem Etkisi | emerald
Online sınavda her çalışana soru ve şık sırası rastgele karıştırılarak gelir; baraj geçildiğinde veya sınavsız doküman okuma onaylandığında eğitim başka onaya gerek kalmadan tescillenir ve Uyum Matrisi yeşile döner.

- [metric] Geçme Barajı | %70 (Sınırsız Tekrar) | purple
- [metric] Geçerlilik &amp; Uyarı | 12 Ay &amp; 15 Gün Alarmı | amber
- [metric] NDK KLV-014 | 11 Resmi Talimat (TL.RAD.01–11) | cyan
- [metric] Hibrit Portal | Video Stream &amp; Web Sınavı | emerald
:::

## 5N1K Kural ve Arayüz Çözümleme Tablosu {#5w1h}

*Uyum matrisi analizi, NDK talimatları, toplu atama, görselli soru havuzu, karıştırmalı sınav ve 15 gün bildirim motoru.*

| NE? (Bileşen / Kontrol) | NEDEN? (Amacı) | NASIL? (Çalışma Mantığı) | NE ZAMAN? (Tetiklenme) | KİM? (Yetkili Rol) |
| --- | --- | --- | --- | --- |
| <strong>Yıllık Eğitim Planı &amp; [Atama Başlat]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Kategori Bazlı Toplu / Tekil Planlama &amp; [Excel İndir]</span> | Yıllık eğitim takvimini hizmet sınıfına göre planlayıp tek adımda tüm hedef personele görev açmak. | Kategori seçildiğinde altındaki tüm aktif eğitimleri (veya isteğe bağlı tekil eğitimi) kapsar; hedef hizmet sınıfına göre katılımcı sayısını otomatik hesaplar ve <strong>[Atama Başlat]</strong> ile toplu görev oluşturur. | Yıllık planlama ve dönem başlangıcında. | Eğitim Sorumlusu / RKS |
| <strong>Plan Bazlı Uyum Raporu &amp; [Personel Detayı]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">[Sertifika PDF İndir] &amp; İlerleme (X/Y)</span> | Aynı personeli tekrar etmeden her yıllık plan eğitimindeki kurumsal uyumu ve bireysel ilerlemeyi izlemek. | Ana tabloda yıllık plandaki her eğitim/kategori için tek özet satır sunar; satıra çift tıklandığında açılan pencerede personelin ilerleme oranını, doğrulama kodunu ve onaylı PDF sertifika çıktısını gösterir. | Denetim ve rutin takipte. | Kalite / RKS / Yönetim |
| <strong>Eğitim Atamaları &amp; Yıl Filtresi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">[Yeni Atama] &amp; [Atamayı İptal Et]</span> | Açılan görevlerin son tarih, okuma, sınav puanı/deneme ve tamamlanma durumlarını tek listede takip etmek. | Yıl, eğitim, birim ve durum süzgeçleriyle atamaları listeler; aynı personele aynı eğitim için ikinci kez bekleyen görev açılmasını engeller ve toplam kayıt özetini gösterir. | Atama takibinde ve görev iptalinde. | Eğitim Sorumlusu / RKS |
| <strong>Sertifikalarım &amp; Kaldığın Yerden Devam Et</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Otomatik Onay &amp; 10 Haneli Doğrulama Kodu</span> | Tamamlanan eğitimler için beklemeden doğrulanabilir katılım belgesi sunmak ve yarım kalan eğitimlere hızla dönmek. | Web Portalda doküman okuma onayı veya barajı geçen online sınav sonrasında eğitimi otomatik onaylayarak 10 haneli benzersiz doğrulama kodlu A4 sertifika üretir. | Eğitim veya sınav tamamlandığında. | Tüm Çalışanlar |
| <strong>Kurumsal Uyum Matrisi &amp; [Excel Raporu]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Personel Matrisi, Takvim &amp; Sertifika İzleme</span> | Hangi çalışanın hangi zorunlu eğitimde eksik veya gecikmiş olduğunu tek ekranda kanıtlamak. | Tüm aktif çalışanları zorunlu eğitimlerle veya cari yılın aktif yıllık eğitim planıyla eşleştirir; masaüstünde 15 gün alarmıyla, Web Portalda ise <strong>Personel Matrisi</strong> ve yıllık tamamlama takvimiyle raporlar. | Denetim ve rutin takipte. | Kalite / RKS / Yönetim |
| <strong>Eğitim Kataloğu &amp; NDK Talimatları (TL.RAD.01–11)</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">[Kurumsal Zorunlu Eğitim] &amp; [Online Sınav Aktif]</span> | Yıllık zorunlu radyasyon müfredatını, geçerlilik ayını, materyali ve RKP talimatlarını yönetmek. | PDF/sunum/video materyalini (Web Portal eğitim doküman görüntüleyicisinde doğrudan açılacak şekilde), geçerlilik ayını (varsayılan 12, süresiz 0), barajı (%) ve NDK RKP 11 talimat setini tutar. | Katalog oluşturulurken ve doküman açılırken. | Yönetici / RKS / Personel |
| <strong>[Seçilen Personele Ata] &amp; [Atamayı İptal Et]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Birim &amp; Hizmet Sınıfı Filtresi</span> | Yüzlerce çalışana tek tek uğraşmadan birim veya meslek grubu bazında eğitim görevi açmak. | Süzülen personellere son tamamlama tarihiyle görev kaydı oluşturur ve bildirim iletir; hatalı görevler iptal edilebilir. | Yıllık eğitim planlamasında. | Eğitim Sorumlusu / RKS |
| <strong>Görselli Soru Havuzu &amp; [Excel'den Soru Yükle]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">[Başka Eğitimden Kopyala...]</span> | Çoktan seçmeli soru bankasını radyolojik görsellerle ve doğrulanmış aktarımla hızla hazırlamak. | Soru köküne ve A–D şıklarına görsel ekler (yalnızca görsel içeren şıkları da korur); soru düzenlemede kategori ve eğitim eşleştirmesini eksiksiz günceller, Excel/CSV aktarımında başlık eşleştirmesi ve geçerli doğru şık doğrulaması yapar. | Sınav soruları hazırlanırken ve düzenlenirken. | Sınav Komisyonu / RKS |
| <strong>Dinamik Karıştırmalı Online Sınav &amp; Tescil</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">[Sınavı Tamamla ve Gönder]</span> | Kopyayı engellemek ve başarı barajını geçen eğitimi bekletmeden onaylamak. | Matematiksel semboller (&lt;, &gt;) dahil tüm soru metinlerini eksiksiz gösterir, her denemede soru/şık sırasını karıştırır ve yalnızca aktif ataması bulunan çalışanın sınavını tesciller. | Çalışan eğitimi tamamlarken. | Tüm Çalışanlar |
| <strong>Takvim Ayı Geçerlilik &amp; 15 Gün Bildirim Motoru</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Mükerrer Bildirim Koruması</span> | Eğitim geçerlilik süresini tam takvim ayına göre hesaplamak ve bitiş öncesi hatırlatmak. | Geçerlilik bitişini sabit 30 gün yerine gerçek takvim ayına göre hesaplar; süresine 15 gün ve daha az kalan eğitimler için ilgili çalışana günde en fazla bir kez hatırlatma gönderir. | Kayıt tescilinde ve zamanlanmış kontrolde. | Sistem Otomatik / Çalışan |
| <strong>Gerçekçi Uyum Oranı ve Şık Görseli Yetki Kilidi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Uyum Raporu &amp; Soru Bankası</span> | Atama yokken yanıltıcı tam uyum gösterilmesini önlemek ve şık görseli düzenlemesini yalnızca yetkili kullanıcılara açmak. | Zorunlu eğitim kaydı bulunmadığında %0 ve boş durum göstergesi sunar; salt-okunur kullanıcılarda şık görseli ekleme/silme düğmelerini kilitler ve aramalı eğitim listesini tek seferde yükler. | Uyum raporu veya soru bankası sekmesi açıldığında. | Eğitim Sorumlusu / RKS |
| <strong>Kalite Dokümanları Havuzu &amp; [Yeni Revizyon] / [Tebliğ Gönder]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">[Yeni Doküman], [Revizyon Geçmişi], [Dosyayı Aç], [Pasife Al]</span> | Talimat, Prosedür, Form, Rehber ve Politika dokümanlarını tek kodla şifreli kasada yönetmek ve güncel revizyonları personele tebliğ etmek. | Yeni revizyon yayınlandığında önceki sürüm otomatik arşivlenir; seçilen personele isteğe bağlı kısa sınav şartıyla okuma görevi gönderilir ve eski revizyondaki bekleyen görevler güncel sürüme taşınır. | Doküman yayınlandığında, revize edildiğinde veya tebliğ açıldığında. | Kalite ve Eğitim Sorumlusu / RKS / Yönetim |
| <strong>Okuma Uyumu &amp; Web Portal Kalite Dokümanları Kütüphanesi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Revizyon Bazlı Okuma Takibi &amp; Tek Tıkla Erişim</span> | Hangi çalışanın güncel revizyonu okuyup onayladığını denetim için izlemek ve sahadaki personele yürürlükteki dokümanlara hızlı erişim sağlamak. | Masaüstü Okuma Uyumu sekmesinde personel, birim, tarih ve tamamlanma yüzdesi listelenir; çalışanlar Web Portal sol menüsündeki Kalite Dokümanları ekranından kategori ve kod/ad aramasıyla güncel dosyalara ulaşır. | Denetim takibinde ve çalışan portaldan doküman açtığında. | Kalite / RKS / Tüm Çalışanlar |
| <strong>Kurumsal Eğitimler &amp; [Süre Uzat] / [Toplu Soru Yükle]</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">[Yeni Kurumsal Eğitim], [Soru Şablonu], [Bağlantı Kopyala], [Excel Dışa Aktar]</span> | Radyoloji dışı hastane personelinin (ameliyathane, acil, yoğun bakım vb.) kurumsal radyasyon güvenliği eğitimlerini ana radyoloji kadrosunu kirletmeden tek ekrandan yönetmek. | Kalite ve Gelişim menüsündeki ayrı Kurumsal Eğitimler ekranından dönem açılır, doküman/sınav bağlanır (tekil veya Excel/CSV şablonuyla toplu soru), bitiş dolduğunda <strong>[Süre Uzat]</strong> uygulanır ve katılımcılar üst/alt birim filtreli PDF sertifika veya SKS/NDK Excel raporu ile izlenir. | Dönem açılışında, sahadan ek süre talep edildiğinde ve denetimde. | Eğitim Sorumlusu / RKS / Yönetim |
| <strong>Açık Kurumsal Eğitim Portalı &amp; Salt-Okunur Sertifika Kilidi</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-400">Dönem Bazlı Kayıt, Hazır Birim Seçimi &amp; [Sertifikamı İndir / Yazdır]</span> | Hastane personelinin kurum içi yazışmayla paylaşılan açık web adresi üzerinden kayıt olup dokümanı okuyarak doğrulama kodlu sertifika almasını sağlamak. | Personel TC Kimlik, Üst/Alt Birim (hazır öneriler veya <em>Diğer</em>) ve dönem şifresiyle KVKK onaylı kayıt olur; radyoloji kadrosundaysa normal Web Portal girişine yönlendirilir. Eğitimi tamamlayanlar süre uzatılsa bile sınava tekrar giremez, yalnızca sertifikalarını indirir. | Resmi yazışma sonrası personel web bağlantısını açtığında. | Radyoloji Dışı Hastane Personeli |

## Kritik Sahada Yanlış Bilinen Kurallar (Mit Avcısı) {#myth-buster}

:::myth Baraj Altında Kalan Personelin Hakkı Biter mi ve Hiç Almamış Olanlar Uyum Oranını Etkiler mi?
### Yanlış Algı
<em>"Online sınavda %70 barajını geçemeyen personelin hakkı yanar ve bir daha giremez; ayrıca kuruma yeni başladığı için eğitimi hiç almamış görünen çalışanlar uyum yüzdesini düşürmez."</em>

### Gerçek Sistem Mantığı
<strong>İkisi de yanlıştır.</strong> Eğitimin amacı öğrenmeyi pekiştirmektir; baraj altında kalan personel materyali inceleyerek sınırsız sayıda sınava yeniden girebilir (her denemede sorular ve şıklar yeniden karıştırılır). Öte yandan Uyum Matrisi tüm aktif personelleri zorunlu eğitimlerle çapraz eşleştirdiği için Hiç Alınmamış mor rozetli çalışanlar genel uyum oranını doğrudan aşağı çeker.
:::

## Süreç Akış Şeması {#workflow}

```mermaid
flowchart TB
 subgraph S1 ["1. AŞAMA: KATALOG, SORU HAVUZU VE ATAMA"]
  direction LR
  A(["Eğitim Kataloğu &amp; TL.RAD.01–11"]) --> B["Materyal (PDF/Video) &amp; Soru Havuzu"]
  B --> C["Birim/Sınıf Filtresi &amp; Seçilen Personele Ata"]
 end

 subgraph S2 ["2. AŞAMA: WEB PORTAL EĞİTİM VE SINAV"]
  direction LR
  D["Web Portalda Doküman / Video İzleme"] --> E{"Online Sınav<br/>Aktif mi?"}
  E -->|Hayır| F["Okudum / İnceledim Onayı"]
  E -->|Evet| G["Dinamik Karıştırmalı Sınav (%70 Baraj)"]
  G -->|Baraj Altı| H["Sınırsız Tekrar Deneme"]
 end

 subgraph S3 ["3. AŞAMA: TESCİL, UYUM MATRİSİ VE UYARI"]
  direction LR
  I["Otomatik Onay &amp; Tescil"] --> J["4 Renkli Uyum Matrisi &amp; Excel Raporu"]
  J --> K(["15 Gün Kala Otomatik Hatırlatma"])
 end

 C ==> D
 F ==> I
 G -->|Baraj Geçildi| I
```

1. **Katalog ve Atama:** Eğitim kataloğu (ve yıllık zorunlu 11 NDK talimatı) materyal ve sorularla hazırlanıp birim veya meslek sınıfı bazlı personele atanır.
2. **Eğitim ve Online Sınav:** Çalışan Web Portalından dokümanı okuyup onaylar veya karıştırmalı online sınavda %70 barajını geçene kadar sınırsız deneme yapabilir.
3. **Tescil ve Uyum Matrisi:** Başarılı tamamlanan eğitim otomatik onaylanır, Uyum Matrisi güncellenir ve süresi 15 gün kalanlara günlük korumalı uyarı iletilir.

## Arayüz Ekran Görünümleri {#screenshots}

![Masaüstü Hizmet İçi Eğitim Uyum Matrisi Ekranı | Kalite ve Eğitim > Hizmet İçi Eğitim > Uyum ve Denetim Raporu | 5 KPI & 4 Durumlu Uyum Matrisi | purple](assets/img/17_1_1_hizmet_ici_egitim_uyum_matrisi.png)

![Masaüstü Soru Havuzu ve Online Sınav Ekranı | Hizmet İçi Eğitim > Sınav Soruları Havuzu | Görselli Soru, Excel İçe Aktarım & Kopyalama | indigo](assets/img/17_2_1_hizmet_ici_egitim_soru_ve_sinav.png)

![Web Portalı Kurumsal Eğitim Uyum Matrisi | Web Portalı > Eğitim Yönetimi > Uyum Matrisi | Birim Bazlı Uyum Analizi & KPI'lar | cyan](assets/img/17_1_2_hizmet_ici_egitim_uyum_matrisi_web.png)

![Web Portalı Personel Eğitim ve Online Sınav Ekranı | Web Portalı > Eğitimlerim | Video İzleme, Doküman Onayı & Online Sınav | emerald](assets/img/17_2_2_hizmet_ici_egitim_soru_ve_sinav_web.png)

## Adım Adım İşlem Rehberi {#step-by-step}

### 1. Eğitim Kataloğu ve Görselli Soru Havuzu Hazırlama

1. **[Hizmet İçi Eğitim ve Online Sınav]** ekranında **Eğitim Kataloğu** sekmesine geçin ve **[Yeni Form]** butonuna tıklayın; eğitim adını, kategoriyi, geçerlilik ayını (yıllık için 12, süresiz için 0), baraj puanını (örneğin %70), **[Kurumsal Zorunlu Eğitim]** ve **[Online Sınav Aktif]** kutularını belirleyip **[Seç...]** ile materyali ekledikten sonra **[Kaydet]**'e basın (**[Aç / Oynat]** ile doğrulayabilirsiniz).
2. NDK RSGD-KLV-014 kapsamındaki 11 zorunlu talimat (<strong>TL.RAD.01</strong>–<strong>TL.RAD.11</strong>) **Kalite Dokümanları** kategorisinde yıllık doküman eğitimi olarak hazır bulunur; personel portaldan okuma onayı verdiğinde SKS ve RKP uyumu güncellenir.
3. **Sınav Soruları Havuzu** sekmesinde soruları ve şıkları tek tek ekleyebileceğiniz gibi (soru ve A–D şıkları için **[Görsel Seç...]** / **[Görsel...]** desteklidir), **[Excel'den Soru Yükle]** ile şablondan toplu yükleyebilir veya **[Başka Eğitimden Kopyala...]** ile önceki eğitimden aktarabilirsiniz.

### 2. Yıllık Eğitim Planı, Toplu Atama ve Uyum Raporu

1. **Yıllık Eğitim Planı** sekmesinde **[Plan Ekle]** butonuna basın; yılı, **Eğitim Kategorisi**'ni (altındaki tüm aktif eğitimler için) veya isteğe bağlı tekil eğitimi, **Eğitim Konusu**'nu ve **Hizmet Sınıfı**'nı seçerek kaydedin (tahmini katılımcı sayısı otomatik hesaplanır). Plan satırından **[Atama Başlat]** ile hedef personele tek adımda görev açabilir veya **[Excel İndir]** ile resmi plan dökümü alabilirsiniz.
2. **Eğitim Atamaları** sekmesinde yıl, eğitim, birim ve durum filtreleriyle tüm görevlerin okuma ve sınav puan/deneme durumlarını izleyin; gerekirse **[Yeni Atama]** veya **[Atamayı İptal Et]** butonlarını kullanın.
3. **Uyum Raporu** sekmesinde üstteki 5 KPI göstergesini (Genel Uyum Oranı, Geçerli Eğitimler, 15 Gün Kalanlar, Süresi Dolanlar ve Hiç Alınmamış) izleyip yıllık plan bazlı özet satırlara çift tıklayarak **[Personel Detayı]** ve **[Sertifika PDF İndir]** işlemlerini yürütün; denetimler için **[Excel Raporu]** butonuna tıklayın.

### 3. Web Portalında Video / Doküman İnceleme, Online Sınav ve Sertifikalarım

1. Kendisine görev atanan personel Web Portalındaki **Eğitimlerim** sekmesinde yer alan **Kaldığın Yerden Devam Et** şeridinden veya kurs kartlarından PDF/sunum dokümanlarını açar ya da videoları izler.
2. Sınav şartı yoksa **Okudum / İnceledim** onayıyla, sınav aktifse **[Sınavı Tamamla ve Gönder]** ekranında barajı geçerek eğitimi otomatik onayla tamamlar; ardından **Sertifikalarım** sekmesinden 10 haneli doğrulama kodunu kopyalayıp A4 sertifikasını PDF olarak indirebilir.

## Sıkça Sorulan Sorular (SSS) {#faq}

:::faq
### Sınavda barajı aşamayan personel için deneme sayısı kısıtlı mıdır?
Hayır. Personel başarı barajına (varsayılan %70) ulaşana kadar eğitim materyalini tekrar inceleyip sınırsız sayıda yeniden sınava girebilir; her yeni denemede sorular ve A–D şıkları otomatik olarak yeniden karıştırılır.

### Uyum Matrisinde "Hiç Alınmamış" görünen çalışanlar kurum puanını etkiler mi?
Evet. Zorunlu eğitimleri henüz hiç tamamlamamış tüm aktif personel mor renkli <strong>Hiç Alınmamış</strong> durumunda listelenir ve genel uyum yüzdesini doğrudan düşürür; bu gruba öncelikle toplu atama yapılmalıdır.

### Online sınavı kapalı olan doküman/video eğitimleri nasıl tamamlanmış sayılır?
Katalogda <strong>[Online Sınav Aktif]</strong> seçeneği işaretlenmemişse personel eğitim dokümanını veya videosunu inceledikten sonra portaldan okuma onayını verdiğinde eğitim doğrudan tamamlandı olarak tescil edilir.

### 15 gün erken uyarı bildirimi günde kaç kez gönderilir?
Arka plandaki bildirim kontrolünde mükerrer uyarı koruması bulunur; geçerlilik süresine 15 gün ve daha az kalan eğitimler için aynı personele günde yalnızca bir kez hatırlatma gönderilir.
:::
