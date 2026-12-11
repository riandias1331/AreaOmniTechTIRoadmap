# 🛡️ VPN (Virtual Private Network)

## 📌 Visão Geral
Uma **VPN** (Virtual Private Network ou *Rede Privada Virtual*) é uma tecnologia de rede que estabelece uma conexão privada e criptografada entre o dispositivo do usuário e uma rede remota através de uma infraestrutura pública, como a Internet.

No contexto de segurança e arquitetura de redes, a VPN garante:

- **Confidencialidade**: impede que terceiros leiam o conteúdo do tráfego.
- **Integridade**: evita alterações nos dados durante a transmissão.
- **Autenticidade**: valida a origem e o destino da conexão.

---

## 📂 Organização no Projeto

Este conteúdo pertence à pasta **`05-seguranca`**:

```text
.
├── 01-fundamentos/
│   └── ferramentas-e-diagnostico/
├── 02-modelos/
├── 03-protocolos/
├── 04-dispositivos/
├── 05-seguranca/
│   └── vpns.md
├── 06-pratica/
└── enderecamento-e-sub-redes/
```

---

## 🧠 Como funciona o túnel VPN

Sem VPN:

- O tráfego do usuário vai direto ao provedor de internet (ISP).
- O servidor de destino vê o IP de origem.

Com VPN:

- O tráfego é encapsulado e criptografado pelo cliente.
- O servidor VPN recebe os pacotes, decodifica e encaminha ao destino.
- O IP visível ao destino é o IP do servidor VPN.

```text
Dispositivo (Cliente) --> [Túnel Criptografado] --> Servidor VPN --> Internet
``` 

### Etapas do processo

1. **Encapsulamento**: os pacotes originais são envolvidos dentro de outro pacote de rede.
2. **Criptografia**: o conteúdo interno é criptografado antes de sair do cliente.
3. **Desencapsulamento**: o servidor VPN desembrulha e encaminha ao destino final.

---

## 🔑 Pilares de segurança da VPN

- **Confidencialidade**: somente o cliente e o servidor VPN conseguem ler o conteúdo.
- **Mascaramento de IP**: o endereço IP real do usuário fica oculto.
- **Integridade**: usa algoritmos de hashing para detectar alterações (ex.: SHA-256).
- **Autenticação**: garante que a conexão é estabelecida entre partes legítimas.

---

## 📐 Principais protocolos de VPN

| Protocolo | Camada OSI | Características | Casos de uso |
|---|---|---|---|
| WireGuard | Aplicação / Kernel | Leve, moderno, alto desempenho, baixo uso de CPU | Conexões móveis e de alta performance |
| OpenVPN | Aplicação | Código aberto, seguro, usa SSL/TLS para troca de chaves | Padrão de mercado para redes corporativas |
| IPsec (IKEv2) | Rede (L3) | Estável em trocas de rede, ideal para mobilidade | Túneis Site-to-Site e acesso remoto móvel |
| L2TP/PPTP | Enlace (L2) | Antigo; PPTP inseguro e obsoleto | Evitar em novas implementações |

---

## 🧪 Modos de acesso principais

- **Remote Access (Client-to-Site)**:
  - O usuário conecta diretamente à rede privada da empresa.
  - Exemplo: home office ou acesso remoto seguro.

- **Site-to-Site**:
  - Duas redes locais são conectadas através da internet.
  - Exemplo: matriz e filial interligadas por túnel VPN.

---

## ✅ Boas práticas

- Use protocolos modernos como **WireGuard** ou **OpenVPN**.
- Evite **PPTP** para novos projetos.
- Habilite autenticação forte e chaveção segura.
- Monitore o uso e aplique atualizações regulares.
- Proteja o endpoint com firewall e antivírus.

---

## 💡 Quando usar VPN

- Acesso remoto seguro a redes corporativas.
- Conexão segura em redes públicas (Wi-Fi liberado).
- Interligação de filiais e escritórios.
- Proteção contra espionagem de tráfego em redes não confiáveis.
