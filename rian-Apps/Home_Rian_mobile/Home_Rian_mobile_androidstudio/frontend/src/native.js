import { Capacitor } from '@capacitor/core'

export const isNative = Capacitor.isNativePlatform()

/** Cor da barra de status (nativo) + theme-color (navegador mobile). */
export async function setBars(color) {
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', color)
  if (!isNative) return
  try {
    const { StatusBar, Style } = await import('@capacitor/status-bar')
    await StatusBar.setStyle({ style: Style.Dark }) // ícones claros
    if (Capacitor.getPlatform() === 'android') await StatusBar.setBackgroundColor({ color })
  } catch { /* plugin indisponível */ }
}

/** Botão voltar do Android: volta para a Home; na Home, fecha o app. */
export async function onBackButton(handler) {
  if (!isNative) return () => {}
  const { App } = await import('@capacitor/app')
  const sub = await App.addListener('backButton', handler)
  return () => sub.remove()
}

export async function exitApp() {
  const { App } = await import('@capacitor/app')
  App.exitApp()
}

export async function hideSplash() {
  if (!isNative) return
  try {
    const { SplashScreen } = await import('@capacitor/splash-screen')
    await SplashScreen.hide()
  } catch { /* ok */ }
}
