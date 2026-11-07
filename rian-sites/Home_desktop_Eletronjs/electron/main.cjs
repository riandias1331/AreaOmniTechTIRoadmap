const { app, BrowserWindow, Menu, shell } = require('electron')
const path = require('path')

const DEV_URL = process.env.VITE_DEV_URL // definido apenas no modo dev
const isDev = !!DEV_URL && !app.isPackaged

let win

function goHome() {
  if (!win) return
  if (isDev) win.loadURL(DEV_URL)
  else win.loadFile(path.join(__dirname, '../dist/index.html'))
}

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 420,
    minHeight: 600,
    backgroundColor: '#0b0d10',
    title: 'Rian · Hub',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })

  goHome()

  // Links externos (http/https) abrem no navegador padrão
  const isExternal = (url) =>
    /^https?:/i.test(url) && !(isDev && url.startsWith(DEV_URL))

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isExternal(url)) shell.openExternal(url)
    return { action: 'deny' }
  })
  win.webContents.on('will-navigate', (e, url) => {
    if (isExternal(url)) {
      e.preventDefault()
      shell.openExternal(url)
    }
  })

  // Alt+← volta, Alt+→ avança (as páginas antigas não têm botão de voltar)
  win.webContents.on('before-input-event', (_e, input) => {
    if (input.type !== 'keyDown' || !input.alt) return
    if (input.key === 'ArrowLeft' && win.webContents.canGoBack()) win.webContents.goBack()
    if (input.key === 'ArrowRight' && win.webContents.canGoForward()) win.webContents.goForward()
  })
}

function buildMenu() {
  const template = [
    {
      label: 'Navegar',
      submenu: [
        { label: 'Início', accelerator: 'CmdOrCtrl+H', click: goHome },
        { label: 'Voltar', accelerator: 'Alt+Left', click: () => win?.webContents.canGoBack() && win.webContents.goBack() },
        { label: 'Recarregar', accelerator: 'CmdOrCtrl+R', click: () => win?.webContents.reload() },
      ],
    },
    {
      label: 'Janela',
      submenu: [
        { role: 'togglefullscreen', label: 'Tela cheia' },
        { role: 'toggleDevTools', label: 'DevTools' },
        { role: 'quit', label: 'Sair' },
      ],
    },
  ]
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

const gotLock = app.requestSingleInstanceLock()
if (!gotLock) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore()
      win.focus()
    }
  })
  app.whenReady().then(() => {
    buildMenu()
    createWindow()
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
  })
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })
}
