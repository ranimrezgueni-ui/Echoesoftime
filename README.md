# Echoes of Time — Android (Play Store)

## 1. Serveur (obligatoire, garde ta clé API secrète)
1. Crée une clé sur https://console.anthropic.com
2. Déploie le dossier `server/` sur Render.com / Railway / Fly.io (Node 18+).
3. Variable d'environnement : `ANTHROPIC_API_KEY=ta_clé`
4. Tu obtiens un lien https://xxxx.onrender.com — teste-le dans le navigateur ("Echoes of Time API OK").
5. Ouvre `www/index.html`, remplace `https://YOUR-SERVER-URL` par ce lien (sans / à la fin).

## 2. Application Android
Prérequis : Node.js 18+, Android Studio.
```
npm install
npx cap add android
npx cap sync
npx cap open android
```
Dans `android/app/src/main/AndroidManifest.xml`, avant `<application>` ajoute :
```
<uses-permission android:name="android.permission.INTERNET"/>
<uses-permission android:name="android.permission.CAMERA"/>
<uses-feature android:name="android.hardware.camera" android:required="false"/>
```
Test : branche ton téléphone (mode développeur) et clique Run dans Android Studio.

## 3. Play Store
1. Icône : Android Studio → File → New → Image Asset.
2. Build → Generate Signed Bundle (AAB). GARDE le fichier .jks en lieu sûr.
3. Compte développeur : https://play.google.com/console (25 $ une fois).
4. Crée l'app, envoie l'AAB, ajoute description, captures d'écran, politique de confidentialité (mentionne : photos envoyées au serveur pour identification, non stockées).
5. Envoie en révision (quelques jours).
