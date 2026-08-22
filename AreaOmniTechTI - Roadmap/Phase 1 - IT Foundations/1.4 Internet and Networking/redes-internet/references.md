# Criar pasta principal
mkdir "Redes e Internet"

# Entrar na pasta
cd "Redes e Internet"

# ----------------------------
# 01 - Fundamentos
# ----------------------------
mkdir "01-fundamentos"
New-Item "01-fundamentos/o-que-e-internet.md" -ItemType File
New-Item "01-fundamentos/como-a-internet-funciona.md" -ItemType File
New-Item "01-fundamentos/tipos-de-rede.md" -ItemType File

# ----------------------------
# 02 - Modelos
# ----------------------------
mkdir "02-modelos"
mkdir "02-modelos/camadas"

New-Item "02-modelos/modelo-osi.md" -ItemType File
New-Item "02-modelos/modelo-tcp-ip.md" -ItemType File
New-Item "02-modelos/comparacao-osi-tcpip.md" -ItemType File
New-Item "02-modelos/modelos.yaml" -ItemType File

New-Item "02-modelos/camadas/camada-fisica.md" -ItemType File
New-Item "02-modelos/camadas/camada-enlace.md" -ItemType File
New-Item "02-modelos/camadas/camada-rede.md" -ItemType File
New-Item "02-modelos/camadas/camada-transporte.md" -ItemType File
New-Item "02-modelos/camadas/camada-aplicacao.md" -ItemType File

# ----------------------------
# 03 - Protocolos
# ----------------------------
mkdir "03-protocolos"
New-Item "03-protocolos/http-https.md" -ItemType File
New-Item "03-protocolos/dns.md" -ItemType File
New-Item "03-protocolos/ftp-smtp-pop3.md" -ItemType File
New-Item "03-protocolos/core-protocolos.md" -ItemType File
New-Item "03-protocolos/protocolos.yaml" -ItemType File

# ----------------------------
# 04 - Dispositivos
# ----------------------------
mkdir "04-dispositivos"
New-Item "04-dispositivos/roteadores.md" -ItemType File
New-Item "04-dispositivos/switches.md" -ItemType File
New-Item "04-dispositivos/firewalls.md" -ItemType File
New-Item "04-dispositivos/network-devices.md" -ItemType File

# ----------------------------
# 05 - Segurança
# ----------------------------
mkdir "05-seguranca"
New-Item "05-seguranca/vpns.md" -ItemType File
New-Item "05-seguranca/proxies.md" -ItemType File
New-Item "05-seguranca/seguranca-redes.md" -ItemType File
New-Item "05-seguranca/security.yaml" -ItemType File

# ----------------------------
# 06 - Prática
# ----------------------------
mkdir "06-pratica"
New-Item "06-pratica/wireshark.md" -ItemType File
New-Item "06-pratica/testes.md" -ItemType File
New-Item "06-pratica/comandos-basicos.md" -ItemType File
New-Item "06-pratica/exemplos-configuracao.md" -ItemType File

# Arquivo de referências geral
New-Item "references.md" -ItemType File
