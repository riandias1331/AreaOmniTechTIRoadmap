# Firebase no iOS (Swift)

1. Adicionar o projeto ao Firebase Console
2. Baixar `GoogleService-Info.plist`
3. Integrar com CocoaPods:
```bash
pod init
pod 'Firebase/Auth'


Usar:

swift
Copy code
import Firebase
FirebaseApp.configure()
yaml
Copy code

---

### 📂 `MOBILE/ios/deploy_appstore.md`
```markdown
# Publicar App iOS na App Store

1. Conta de desenvolvedor Apple (US$99/ano)
2. Gerar build no Xcode (.ipa)
3. Subir para o App Store Connect com o Transporter
4. Preencher ficha do app, revisar e publicar