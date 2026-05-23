# KonseptPost - Claude.ai Devam Kılavuzu

Bu proje KonseptPost mimari kariyer ve eşleştirme platformunun kaynak kodlarını içerir. Google AI Studio üzerinde oluşturulmuş olup, Claude.ai üzerinde geliştirmeye devam etmek için tam olarak yapılandırılmıştır.

## Teknoloji Yığını (Tech Stack)
- **Framework:** React 18+ (Vite ile)
- **Dil:** TypeScript
- **Stil & Tasarım:** Tailwind CSS
- **Veritabanı & Kimlik Doğrulama:** Firebase (Firestore)
- **Animasyon:** Motion (Framer Motion)
- **Grafikler:** Recharts (Aday analiz radar ve bar grafikleri için)
- **İkonlar:** Lucide React

## Önemli Modüller & Dosyalar
- `src/pages/CandidateAssessment.tsx`: Mimari adayların teknik ve psikolojik profilini analiz edip ofislerle % eşleşme oranlarını gösteren modül.
- `src/pages/CandidateDashboard.tsx`: Aday paneli, %100 profil doluluk barı ve bizzat eşleştirme kampanya uyarıları.
- `src/pages/KonseptPost.tsx`: Ana akış, portfolyolar ve VIP hedefli gönderim banner'ı.
- `src/stores/AppContext.tsx`: Global uygulama state'i, bildirimler ve geçici veri (mock) yönetimi. Uygulama Firebase'e tamamen bağlanana kadar geçici veriler buradan sağlanır.
- `firebase-blueprint.json` & `firestore.rules`: Uygulamanın veritabanı şeması ve güvenlik kuralları.
- `tailwind.config.js` / `index.css`: Küresel stil, renk paletleri (Neo-brutalizm & Dark tema uyarlamaları).

## Claude.ai'da Geliştirmeye Devam Etmek İçin İpuçları
Claude.ai ile çalışmaya başladığınızda aşağıdaki komut istemi (prompt) şablonunu kullanarak bağlamı ona hızlıca aktarabilirsiniz:

> "Merhaba Claude, elimde Vite + React + TypeScript ve Tailwind CSS kullanılarak oluşturulmuş, Firebase altyapısına sahip bir mimari kariyer eşleştirme platformu projesi var (KonseptPost). Ekteki dosyaları inceleyerek projenin genel yapısını anlayabilirsin. Uygulamada Recharts, Sonner (toast mekanizması) ve Motion kütüphaneleri kullanılıyor. [BUNU GELİŞTİRMEK İSTİYORUM] konusunda bana kod yazarak yardımcı olur musun?"

### Claude.ai'a Yüklerken Tavsiye Edilen Dosyalar (Eğer tamamını yükleyemezseniz)
Eğer sadece belirli bir sayfa üzerinde değişiklik yapacaksanız:
1. `src/App.tsx` (Route yapısını görmesi için)
2. İlgili `src/pages/HedefSayfa.tsx` dosyası
3. `src/stores/AppContext.tsx` (Veri yapısını görmesi için)
4. (Opsiyonel) Değişiklik uygulanacak alt componentler.

## Yerel Kurulum (Local Development)
Projeyi bilgisayarınıza indirdikten sonra çalıştırmak için terminalde sırasıyla şu komutları kullanın:

```bash
npm install     # Tüm bağımlılıkları kurar
npm run dev     # Geliştirme sunucusunu port 3000 üzerinde başlatır
```
Önemli: Firebase kullanılabilmesi için kendi `.env` dosyanızı oluşturup API anahtarlarınızı girmeniz gerekmektedir.
