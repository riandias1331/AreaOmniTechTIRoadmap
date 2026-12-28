 Aula: Introdução ao Blockchain e Web3
🎯 Objetivo da Aula
Compreender os fundamentos do blockchain, sua estrutura imutável, e como essa tecnologia permite a criação de aplicações descentralizadas (dApps) através de contratos inteligentes.

📖 Resumo da Aula
1. O que é Blockchain?
Blockchain como Livro-Razão Digital: Registro imutável de transações distribuído em uma rede descentralizada.

Problema Tradicional: Como evitar adulteração em registros digitais (ex: adicionar um "zero" extra em uma dívida).

Solução: Combinação de hashing + descentralização + consenso.

2. Hashing vs Criptografia
Criptografia (ex: Cifra de César): Reversível (com chave).

Hashing (ex: SHA-256): Unidirecional → Transforma dados em um código único de tamanho fixo.

Exemplo: SHA-256("123") = a665a459...

Propriedade Crucial: É fácil calcular o hash, mas praticamente impossível reverter.

3. Estrutura de um Bloco
Cada bloco contém:

Dados: Transações ou informações.

Hash do Bloco Anterior: Conecta os blocos em uma cadeia.

Nonce: Número usado para encontrar um hash válido (que atenda a critérios, ex: começar com zeros).

4. Mineração e Prova de Trabalho (PoW)
Mineração: Processo de encontrar um nonce que produza um hash válido.

Dificuldade: Ajustada para manter o tempo de criação de blocos consistente.

Consumo Energético: Intencionalmente alto para evitar ataques.

5. Imutabilidade do Blockchain
Se qualquer dado em um bloco for alterado:

Seu hash muda.

Invalidará todos os blocos subsequentes.

Para fraudar, seria necessário reminerar todos os blocos → Computacionalmente inviável.

6. Descentralização
Múltiplos nós mantêm cópias idênticas do blockchain.

Consenso: Se um nó tenta adulterar, os outros rejeitam sua versão.

Elimina a necessidade de confiança em uma entidade central.

7. Contratos Inteligentes (Ethereum)
Inovação: Armazenar código executável no blockchain.

Exemplo: Contrato de crowdfunding que libera fundos automaticamente quando a meta é atingida.

Vantagem: Elimina intermediários e executa logicamente de forma previsível.

🛠️ Como Estudar na Prática
Ferramentas Recomendadas:
VS Code + Extensões (Solidity, Hardhat, MetaMask).

MetaMask: Carteira para interagir com dApps.

Hardhat/Truffle: Frameworks de desenvolvimento.

Ganache: Blockchain local para testes.

Passos Iniciais:
Configurar Ambiente:

bash
npm init -y
npm install --save-dev hardhat
npx hardhat
Escrever um Contrato Simples (ex: Crowdfunding.sol).

Testar e Implantar em rede local (Ganache).

Integrar com Frontend (React + Vite) usando ethers.js.

🔗 Recursos Úteis
Demo Cifra de César

Calculadora SHA-256

Simulador de Blockchain

Documentação Solidity

Tutoriais Hardhat

🚀 Próximos Passos
Praticar escrevendo contratos inteligentes.

Explorar testnets (Goerli, Sepolia).

Participar de projetos open source no GitHub.

Acompanhar a evolução da Ethereum (ex: transição para Proof-of-Stake).