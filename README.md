# Göl Günlüğü – Android & iOS

Oyun [Capacitor](https://capacitorjs.com) ile yerel bir mobil uygulamaya sarıldı. Oyun kodu `www/index.html` içinde; çevrimdışı çalışır (three.js yerel kopyalanır).

## Gereksinimler
- Node.js 18+
- **Android:** Android Studio
- **iOS:** Mac + Xcode + CocoaPods (iOS derlemesi yalnızca Mac'te yapılabilir)

## Kurulum (bir kez)
```bash
npm install
npm run prepare-web          # three.min.js'i www/ içine kopyalar
npx cap add android          # Android projesini oluşturur
npx cap add ios              # iOS projesini oluşturur (Mac)
npm run assets               # ikon ve açılış ekranlarını üretir
```

## Çalıştırma
```bash
npm run android              # Android Studio açılır → ▶ Run
npm run ios                  # Xcode açılır → ▶ Run
```
Oyunda değişiklik yaptıktan sonra `npm run sync` yeterli.

## Mağazaya yükleme
- **Google Play:** Android Studio → Build → Generate Signed Bundle (AAB). Geliştirici hesabı: 25 $ (tek sefer).
- **App Store:** Xcode → Product → Archive → Distribute App. Apple Developer hesabı: 99 $/yıl.
- Paket kimliğini (`com.golgunlugu.app`) `capacitor.config.json` içinde kendi kimliğinizle değiştirin; bunu `cap add` öncesinde yapın.

## Notlar
- Kayıtlar cihazda saklanır (localStorage + IndexedDB yedeği).
- Titreşim Android'de çalışır; iOS WebView'ı `navigator.vibrate` desteklemez.

## Bilgisayarda Android Studio olmadan APK (GitHub ile)
1. github.com'da ücretsiz bir depo (repository) açın ve bu klasörün içindekileri (`.github` klasörü dahil) yükleyin.
2. Depoda **Actions** sekmesi → **APK olustur** → **Run workflow**.
3. 3–5 dakika sonra bitince çalışma sayfasının altındaki **Gol-Gunlugu-APK** dosyasını indirin, zip'ten `app-debug.apk` çıkar.
4. APK'yı telefona atıp açın (Ayarlar'dan "bilinmeyen kaynaklardan yüklemeye" izin verin).
Not: Bu debug APK'dır; doğrudan kurulur ama Google Play'e yüklemek için imzalı AAB gerekir.
