# 3º Semestre – Superfaculdade AreaTIOmnitech - Probabilidade e Estatística I

---

## Introdução Redes de Computadores II: Segurança e Roteamento

Redes de Computadores II aprofunda os conceitos de Redes I, focando em **segurança** (proteção de dados e autenticação) e **roteamento** (protocolos dinâmicos e caminhos eficientes). Esta seção apresenta fundamentos, técnicas, protocolos e aplicações práticas com exemplos e exercícios.

---

## 1. Segurança em Redes

### Definição
Conjunto de técnicas e ferramentas para proteger dados, sistemas e comunicações contra acessos não autorizados, ataques e falhas.

### Conceitos Fundamentais

- **Confidencialidade**: Dados acessíveis apenas aos autorizados (ex.: criptografia)
- **Integridade**: Dados não alterados indevidamente (ex.: hashes)
- **Autenticidade**: Verificação da identidade de usuários/sistemas (ex.: senhas, certificados)
- **Disponibilidade**: Acesso contínuo aos recursos (ex.: proteção contra DDoS)

### Técnicas Principais

- **Criptografia**: Simétrica (ex.: AES) e assimétrica (ex.: RSA)
- **Firewalls**: Filtram tráfego com base em regras predefinidas
- **VPNs**: Criam túneis seguros para comunicação remota
- **IDS/IPS**: Sistemas de detecção e prevenção de intrusos

### Exemplos Práticos

- HTTPS usa SSL/TLS (criptografia) para proteger dados em transações web
- Firewall bloqueia tráfego de IPs não confiáveis

### Aplicações

- Segurança em e-commerce
- Proteção de dados corporativos
- Privacidade em redes públicas

### Desafios e Ameaças

- Ataques como phishing, malware e DDoS
- Vulnerabilidades em protocolos legados
- Necessidade de atualização contínua de defesas



---

## 2. Roteamento em Redes

### Definição
Processo de determinar os caminhos mais eficientes para pacotes de dados entre origem e destino através da rede.

### Conceitos Fundamentais

- **Roteamento Estático**: Rotas fixas configuradas manualmente (não se adapta a mudanças)
- **Roteamento Dinâmico**: Rotas ajustadas automaticamente por protocolos (se adapta em tempo real)
- **Tabela de Roteamento**: Lista de caminhos para destinos (contém IP, gateway, métrica e interface)

### Protocolos de Roteamento

| Protocolo | Descrição | Uso |
|-----------|-----------|-----|
| **RIP** | Usa contagem de saltos; simples mas limitado | Redes pequenas |
| **OSPF** | Usa algoritmo de Dijkstra; eficiente | Redes médias/grandes |
| **BGP** | Gerencia roteamento entre sistemas autônomos | Internet/Provedores |

### Exemplos Práticos

- **OSPF**: Calcula o menor caminho em uma rede corporativa usando métricas de custo
- **BGP**: Conecta provedores de Internet, selecionando rotas entre domínios de forma inteligente

### Aplicações

- Redes corporativas e data centers
- ISPs (Internet Service Providers)
- Balanceamento e otimização de tráfego

### Desafios e Considerações

- Escalabilidade em redes muito grandes
- Convergência rápida durante falhas
- Segurança contra ataques de roteamento



---

## 3. Exemplos Práticos

### Configuração de Firewall (Pseudo-código iptables)

```bash
# Bloquear tráfego de um IP específico
iptables -A INPUT -s 192.168.1.100 -j DROP

# Permitir tráfego HTTPS (porta 443)
iptables -A INPUT -p tcp --dport 443 -j ACCEPT
```

### Configuração de Roteamento Estático (Cisco-like)

```
# Adicionar rota estática
ip route 192.168.2.0 255.255.255.0 192.168.1.1

# Exibir tabela de roteamento
show ip route
```

### Configuração de OSPF (Cisco-like)

```
# Habilitar OSPF no roteador
router ospf 1
network 192.168.1.0 0.0.0.255 area 0
```

---

## 4. Exercícios Práticos

1. **Firewall**: Configure um firewall (em pseudo-código) para:
   - Bloquear tráfego UDP na porta 123
   - Permitir TCP na porta 80

2. **Rota Estática**: Escreva uma configuração de rota estática para redirecionar pacotes de 10.0.0.0/24 para o gateway 192.168.0.1

3. **Tabela de Roteamento**: Simule uma tabela de roteamento com 3 destinos (ex.: IP, máscara, gateway, métrica)

4. **OSPF**: Descreva o processo de roteamento OSPF para uma rede com 3 roteadores

---

## 5. Exercícios Teóricos

1. **Criptografia**: Explique a diferença entre criptografia simétrica e assimétrica, com exemplos práticos

2. **Firewall**: Como um firewall contribui para a segurança de uma rede? Dê um exemplo específico

3. **Comparação de Protocolos**: Compare RIP e OSPF em termos de eficiência, escalabilidade e uso

4. **BGP**: Por que o BGP é essencial para a Internet? Explique seu papel na interconexão global

---

## 6. Respostas dos Exercícios

### Respostas Práticas

**Firewall:**
```bash
iptables -A INPUT -p udp --dport 123 -j DROP
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
```

**Rota Estática:**
```
ip route 10.0.0.0 255.255.255.0 192.168.0.1
```

**Tabela de Roteamento:**

| Destino | Máscara | Gateway | Métrica |
|---------|---------|---------|---------|
| 192.168.1.0 | 255.255.255.0 | 192.168.0.1 | 1 |
| 10.0.0.0 | 255.255.255.0 | 192.168.0.2 | 2 |
| 172.16.0.0 | 255.255.0.0 | 192.168.0.3 | 3 |

**OSPF - Processo de Roteamento:**

1. Roteador 1 anuncia rede 192.168.1.0/24 na área 0
2. Roteador 2 recebe o anúncio e calcula o menor caminho usando algoritmo de Dijkstra
3. Roteador 3 atualiza sua tabela de roteamento com as rotas aprendidas
4. Sistema converge quando todos têm conhecimento das mesmas rotas (convergência em área 0)


