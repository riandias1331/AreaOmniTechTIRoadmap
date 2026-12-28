## O que é Docker?

Docker é uma plataforma de código aberto que permite criar, empacotar e executar aplicações em containers. Containers são ambientes isolados que garantem que o software funcione de maneira consistente, independentemente do ambiente em que está sendo executado.

---

## Docker vs Kubernetes: Diferenças

| Docker                          | Kubernetes                         |
|----------------------------------|------------------------------------|
| Plataforma para criar e gerenciar containers individuais | Orquestrador para gerenciar múltiplos containers em clusters |
| Foca no empacotamento e execução de aplicações | Foca na automação de implantação, escalonamento e gerenciamento de containers |
| Gerencia containers em uma única máquina | Gerencia containers distribuídos em várias máquinas (nós) |
| Simples para projetos pequenos e médios | Ideal para aplicações complexas e de grande escala |
| Usa Docker Compose para orquestração simples | Usa YAML para definir e gerenciar recursos complexos |

**Resumo:**  
Docker é usado para criar e rodar containers. Kubernetes é usado para orquestrar e gerenciar muitos containers em produção.

## Máquinas Virtuais vs Docker

| Máquinas Virtuais (VMs)           | Docker (Containers)                |
|-----------------------------------|------------------------------------|
| Executam um sistema operacional completo | Compartilham o kernel do host, isolando apenas o necessário |
| Mais pesadas (consomem mais recursos) | Mais leves e eficientes           |
| Inicialização mais lenta           | Inicialização quase instantânea    |
| Maior isolamento e segurança       | Isolamento eficiente, mas menor que VMs |
| Ideal para rodar diferentes sistemas operacionais | Ideal para rodar múltiplas aplicações no mesmo SO |

**Resumo:**  
Máquinas virtuais virtualizam hardware inteiro, enquanto Docker virtualiza apenas o sistema operacional, tornando containers mais leves e rápidos para desenvolvimento e implantação de aplicações.