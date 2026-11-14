# Rian Hub · Mobile (Capacitor)

O app Android é o mesmo frontend React empacotado (pasta `android/`).

## Pré-requisitos
- Android Studio (inclui SDK e JDK 17+) · Node 18+
- iOS: só em Mac com Xcode → `npx cap add ios` (a pasta `ios/` não está no projeto)

## Fluxo
```bash
npm install
npm run android        # build web + sync + abre o Android Studio
npm run android:run    # build + sync + instala no aparelho/emulador conectado
```
Depois de mudar qualquer coisa no React: rode `npm run android` de novo (o build é copiado para dentro do app).

## Falando com a API
No celular `localhost` é o próprio aparelho. Use o IP do PC na mesma rede Wi-Fi:
1. Backend: `PORT=3333` e escutando em 0.0.0.0 (já é assim). Libere a porta 3333 no firewall do PC.
2. No app, a tela de erro (ou o botão ⚙ no rodapé da Home) pede o endereço: `http://192.168.0.10:3333/api`.
3. Para produção, publique o backend (o `Dockerfile` serve) e use `https://seu-servidor/api`.
   Aí remova `usesCleartextTraffic` do `AndroidManifest.xml` e `"cleartext"` do `capacitor.config.json`.

## Ícones e splash
Edite os PNGs em `assets/` e rode `npm run assets`.

## O que é específico do mobile
- botão voltar do Android → Home (na Home, fecha o app)
- barra de status colorida por página, splash, safe-area (entalhe e barra de gestos)
- campos com 16px (iOS não dá zoom) e botões ↑↓ na Rotina (arrastar não funciona no toque)
