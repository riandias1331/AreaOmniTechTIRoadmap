Aqui está o conteúdo otimizado para ficar visualmente organizado no Notion (com tabelas, blocos de código e alertas):🐧 Monitorar e Gerenciar Processos no LinuxGuia Prático com ps, kill e top (2026)Este guia apresenta como gerenciar processos no Linux de forma eficiente.

1. ps – Lista processos (Process Status)Mostra uma "foto" dos processos em execução no momento.📋 Comandos mais úteisComandoO que fazQuando usarps auxLista todos os processos (formato BSD)Visão geral completaps -efLista todos os processos (formato UNIX)Alternativa comum ao auxps aux | grep nomeFiltra processos por nomeEncontrar um processo específicops -p PID -o %cpu,%mem,cmdMostra CPU, memória e comandoDetalhes de um PID específicops -u seu_usuarioMostra processos do seu usuárioVer o que você está rodando💻 Exemplos práticosBash# Ver todos os processos (mais comum)
ps aux

# Procurar o processo do Firefox
ps aux | grep firefox

# Ver uso de CPU e memória de um PID específico (ex: 1234)
ps -p 1234 -o %cpu,%mem,cmd

# Ver os 10 processos que mais usam memória
ps aux --sort=-%mem | head -n 10
2. kill – Encerra processosUsado para enviar sinais a processos (terminar forçadamente ou carregar configurações).🚦 Sinais mais usadosSinalComando curtoSignificadoQuando usarSIGTERMkill PIDPedido educado de términoTentar encerrar normalmenteSIGKILLkill -9 PIDForça o término imediatoProcesso travado ou ignora SIGTERMSIGINTkill -2 PIDMesmo que Ctrl+CSimular interrupção manualSIGHUPkill -1 PIDRecarrega configuraçãoReiniciar serviço sem parar⚠️ Dica de segurança: Sempre tente kill (SIGTERM) antes de kill -9. Processos que recebem SIGTERM podem salvar dados antes de fechar.💻 Exemplos práticosBash# Matar processo pelo PID
kill 1234

# Forçar término (use com cuidado!)
kill -9 1234

# Matar todos os processos pelo nome
pkill firefox

# Enviar SIGTERM de forma segura pelo nome
pkill -15 firefox
3. top – Monitoramento em tempo realMostra processos ordenados por uso de recursos de forma interativa.⌨️ Atalhos dentro do topq: Sairk: Matar processo (solicita o PID)1: Mostrar uso de CPU por núcleo individualShift + M: Ordenar por uso de MemóriaShift + P: Ordenar por uso de CPUz: Colorir a interface🌟 Alternativa recomendada: htopO htop é visualmente superior e permite o uso do mouse.Bash# Instalação (Debian/Ubuntu)
sudo apt update && sudo apt install htop

# Executar
htop
🚀 Resumo: Quando usar o quê?Ver tudo rápido: ps auxAchar algo específico: ps aux | grep nomeMonitorar agora: htopProcesso travou: kill -9 PIDMatar vários pelo nome: pkill nome🛠️ Automação (Script Simples)Crie um arquivo kill_process.sh para agilizar:Bash#!/bin/bash
# Uso: ./kill_process.sh "nome_do_processo"
pkill -f "$1" && echo "✅ Processo $1 terminado" || echo "❌ Processo não encontrado"
Dica para o Notion: Use o comando /code para blocos de código e /table para as listas acima.