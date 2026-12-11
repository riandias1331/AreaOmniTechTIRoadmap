// ...existing code...

# DNS — Domain Name System (Guia Prático)

Resumo: DNS traduz nomes de domínio em endereços IP e fornece diversos registros usados por serviços de rede (e‑mail, verificação, aliases). É hierárquico, distribuído e fortemente dependente de cache.

---

## O que é
DNS é um sistema distribuído que resolve nomes legíveis (ex: exemplo.com) em endereços IP (IPv4/IPv6) e devolve outros metadados (MX, TXT, etc).

---

## Como funciona (fluxo básico)
1. Aplicação solicita resolução (ex.: navegador).  
2. Resolver local (OS/ISP) verifica cache.  
3. Se necessário: consulta recursiva → Root → TLD → Authoritative.  
4. Authoritative responde com o registro.  
5. Resolver responde ao cliente e armazena em cache por TTL.

Comandos de diagnóstico: `dig +trace exemplo.com`, `nslookup exemplo.com`.

---

## Tipos principais de registros (RR - Resource Records)
- A: IPv4  
- AAAA: IPv6  
- CNAME: alias (ponte para outro nome)  
- MX: servidores de e‑mail (prioridade)  
- NS: servidores autoritativos para a zona  
- TXT: texto livre (SPF, DKIM, verificação)  
- SOA: Start of Authority (metadados da zona, serial, refresh, retry, expire, TTL)  
- PTR: reverse DNS (IP → nome)  
- SRV: serviços (ex.: _sip._tcp.example.com)

Exemplo de linhas em zone file:
```
$ORIGIN example.com.
@    3600 IN SOA ns1.example.com. hostmaster.example.com. (2025120701 7200 3600 1209600 3600)
     3600 IN NS  ns1.example.com.
     3600 IN NS  ns2.example.com.
www  3600 IN A   198.51.100.25
mail 3600 IN MX  10 mail.example.com.
_ldap._tcp 3600 IN SRV 0 5 389 ldap.example.com.
```

---

## Zone files e SOA
- SOA contém serial (controle de versão), refresh/retry/expire, TTL.  
- Alterar serial para propagação (formato YYYYMMDDnn é comum).

---

## TTL e cache
- TTL define tempo em segundos que resolvers mantêm resposta em cache.  
- TTL curto aumenta consultas; TTL longo reduz carga mas atrasa mudanças.

---

## Reverse DNS
- Mapeamento IP → nome usando zonas in‑addr.arpa (IPv4) e ip6.arpa (IPv6).  
- Importante para deliverability de e‑mail.

---

## Segurança
- DNS spoofing / cache poisoning — mitigar com DNSSEC.  
- DNSSEC: assinaturas RRSIG, chaves KSK/ZSK, provê verificação de integridade/autenticidade.  
- TLS/HTTPS para resolvers: DoT (DNS over TLS), DoH (DNS over HTTPS) para privacidade.

---

## Ataques comuns e mitigação
- Amplification DDoS (DNS UDP amplification) — evitar servidores abertos; rate limiting.  
- Cache poisoning — habilitar DNSSEC, usar resolvers atualizados.  
- Typosquatting/phishing — monitorar registros e marcas.

---

## Implementações e configuração
- Servidores autoritativos: BIND, nsd, PowerDNS, Microsoft DNS.  
- Resolvers/recursivos: Unbound, BIND, systemd-resolved, dnsmasq, Google Public DNS (8.8.8.8).  
- Arquivo cliente: `/etc/resolv.conf` (Linux), configurações de adaptador (Windows).

---

## Ferramentas úteis
- dig: `dig example.com A`, `dig @8.8.8.8 example.com MX`  
- nslookup: `nslookup example.com 8.8.8.8`  
- host: `host -t TXT example.com`  
- tcpdump/wireshark: capturar consultas DNS (porta 53)  
- rndc (BIND): controlar servidor DNS

---

## Boas práticas
- Usar múltiplos NS distribuídos geograficamente.  
- Controlar TTL conforme necessidade de mudanças.  
- Assinar zonas críticas com DNSSEC.  
- Monitorar taxas de erro e latência das consultas.  
- Documentar serial e processos de atualização (CI para zonas se aplicável).

---

Arquivo: `dns.md` — localização: 10-redes-internet/03-protocolos
// ...existing code...