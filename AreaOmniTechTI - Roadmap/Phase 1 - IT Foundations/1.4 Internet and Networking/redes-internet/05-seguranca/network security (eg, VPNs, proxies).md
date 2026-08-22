# Network Security — VPNs e Proxies (Resumo)

Resumo: VPNs e proxies são ferramentas para controlar, proteger ou ocultar tráfego de rede. VPN opera na camada de rede criando túnel criptografado; proxy atua na camada de aplicação intermediando requisições.

---

## VPN (Virtual Private Network)
- O que faz: cria túnel criptografado entre cliente e servidor/roteador; oculta IP real e protege tráfego em redes públicas.  
- Tipos/populares: IPsec, OpenVPN, WireGuard.  
- Uso comum: acesso remoto seguro a redes corporativas, conexão segura em Wi‑Fi público, ligação site‑to‑site.  
- Vantagens: criptografia de todo o tráfego, roteamento transparente, proteção contra sniffing.  
- Limitações: possível perda de desempenho, configuração/gestão requeridas, confiança no provedor.

Comandos/ ferramentas:
- WireGuard: wg-quick up wg0  
- OpenVPN: openvpn --config client.ovpn

---

## Proxy
- O que faz: atua como intermediário entre cliente e servidor, podendo filtrar, cachear ou anonimizar requisições.  
- Tipos: HTTP(S) Proxy, SOCKS5 Proxy, transparenт proxy, reverse proxy (Nginx, HAProxy).  
- Uso comum: controle de acesso, cache, balanceamento, anonimização parcial.  
- Vantagens: granularidade por aplicação, fácil implantação para navegação/browser.  
- Limitações: pode não criptografar todo o tráfego; requer configuração por aplicação; confiança no proxy.

Exemplos/uso:
- HTTP proxy para cache e filtragem de conteúdo.  
- SOCKS5 para encaminhar tráfego TCP/UDP de aplicações.

---

## Diferenças principais

| Característica | VPN | Proxy |
|---|---:|---:|
| Criptografia | Sim (todo tráfego) | Opcional (apenas se HTTPS/SSH) |
| Camada | Rede (L3) | Aplicação (L7) |
| Escopo | Todo o dispositivo/rede | Aplicações configuradas |
| Transparência | Transparente ao app | Requer configuração do cliente |
| Uso típico | Acesso remoto, site‑to‑site | Filtragem, cache, anonimato por app |

---

## Riscos comuns e mitigação
- MITM em proxies maliciosos — usar TLS end‑to‑end e validar certificados.  
- Logs em provedores não confiáveis — escolher provedores com política clara e auditada.  
- Configuração incorreta (split‑tunneling, rotas) — revisar políticas de rota/NAT.  
- Vazamento de DNS — forçar resolução via túnel/VPN DNS ou DoH/DoT.  
- Performance/latência — dimensionar capacidade, usar criptografia eficiente (WireGuard).

Boas práticas:
- Preferir protocolos modernos (WireGuard, TLS 1.2/1.3).  
- Habilitar kill switch em VPNs para evitar vazamentos.  
- Usar proxies somente quando necessário e com autenticação/ACL.  
- Monitorar logs, auditoria e rotinas de atualização/patch.

---

## Recomendações rápidas
- Acesso remoto corporativo: VPN com autenticação forte (certificados + MFA).  
- Anonimato de navegação: combinar proxy+HTTPS ou VPN confiável.  
- Filtragem e cache em rede corporativa: reverse proxy/forward proxy com TLS inspection apenas quando necessário e com controles de privacidade.

```// filepath: e:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap\AreaOmniTechTI\10-redes-internet\05-seguranca\network-security-vpn-proxies.md

# Network Security — VPNs e Proxies (Resumo)

Resumo: VPNs e proxies são ferramentas para controlar, proteger ou ocultar tráfego de rede. VPN opera na camada de rede criando túnel criptografado; proxy atua na camada de aplicação intermediando requisições.

---

## VPN (Virtual Private Network)
- O que faz: cria túnel criptografado entre cliente e servidor/roteador; oculta IP real e protege tráfego em redes públicas.  
- Tipos/populares: IPsec, OpenVPN, WireGuard.  
- Uso comum: acesso remoto seguro a redes corporativas, conexão segura em Wi‑Fi público, ligação site‑to‑site.  
- Vantagens: criptografia de todo o tráfego, roteamento transparente, proteção contra sniffing.  
- Limitações: possível perda de desempenho, configuração/gestão requeridas, confiança no provedor.

Comandos/ ferramentas:
- WireGuard: wg-quick up wg0  
- OpenVPN: openvpn --config client.ovpn

---

## Proxy
- O que faz: atua como intermediário entre cliente e servidor, podendo filtrar, cachear ou anonimizar requisições.  
- Tipos: HTTP(S) Proxy, SOCKS5 Proxy, transparenт proxy, reverse proxy (Nginx, HAProxy).  
- Uso comum: controle de acesso, cache, balanceamento, anonimização parcial.  
- Vantagens: granularidade por aplicação, fácil implantação para navegação/browser.  
- Limitações: pode não criptografar todo o tráfego; requer configuração por aplicação; confiança no proxy.

Exemplos/uso:
- HTTP proxy para cache e filtragem de conteúdo.  
- SOCKS5 para encaminhar tráfego TCP/UDP de aplicações.

---

## Diferenças principais

| Característica | VPN | Proxy |
|---|---:|---:|
| Criptografia | Sim (todo tráfego) | Opcional (apenas se HTTPS/SSH) |
| Camada | Rede (L3) | Aplicação (L7) |
| Escopo | Todo o dispositivo/rede | Aplicações configuradas |
| Transparência | Transparente ao app | Requer configuração do cliente |
| Uso típico | Acesso remoto, site‑to‑site | Filtragem, cache, anonimato por app |

---

## Riscos comuns e mitigação
- MITM em proxies maliciosos — usar TLS end‑to‑end e validar certificados.  
- Logs em provedores não confiáveis — escolher provedores com política clara e auditada.  
- Configuração incorreta (split‑tunneling, rotas) — revisar políticas de rota/NAT.  
- Vazamento de DNS — forçar resolução via túnel/VPN DNS ou DoH/DoT.  
- Performance/latência — dimensionar capacidade, usar criptografia eficiente (WireGuard).

Boas práticas:
- Preferir protocolos modernos (WireGuard, TLS 1.2/1.3).  
- Habilitar kill switch em VPNs para evitar vazamentos.  
- Usar proxies somente quando necessário e com autenticação/ACL.  
- Monitorar logs, auditoria e rotinas de atualização/patch.

---

## Recomendações rápidas
- Acesso remoto corporativo: VPN com autenticação forte (certificados + MFA).  
- Anonimato de navegação: combinar proxy+HTTPS ou VPN confiável.  
- Filtragem e cache em rede corporativa: reverse proxy/forward proxy com TLS inspection apenas quando necessário e com controles de privacidade.
