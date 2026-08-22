# Introdução ao Electron

## instalação
mkdir electron-test
cd electron-test
npm init -y
npm install electron --save-dev

##  package.jsons 
{
  "name": "electron-todolist",
  "version": "1.0.0",
  "description": "Aplicativo básico de To-Do List com Electron",
  "main": "main.js",
  "scripts": {
    "start": "electron .",
    "build": "electron-builder"
  },
  "keywords": ["todo", "electron", "desktop"],
  "author": "Seu Nome",
  "license": "MIT",
  "devDependencies": {
    "electron": "^28.0.0"
  }
}


## Estrutura básica do projetos
electron-todolist/
├── package.json
├── main.js
├── preload.js
└── index.html

## Código principal
const { app, BrowserWindow } = require('electron');
