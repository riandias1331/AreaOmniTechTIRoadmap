Copie a estrutura de pastas (sem arquivos) em 1 segundo no terminal (Linux / macOS / Windows)

Este arquivo reúne comandos rápidos para copiar apenas a árvore de diretórios (sem arquivos) entre dois caminhos. Substitua `/caminho/origem` e `/caminho/destino` pelos caminhos desejados.

## Linux / macOS — método rápido (recomendado: rsync)

```bash
rsync -a -f"+ */" -f"- *" /caminho/origem/ /caminho/destino/
```

- O `rsync` replica a hierarquia de pastas (apenas diretórios). Preserva atributos e é muito rápido.

Alternativa POSIX usando `find` + `xargs`

```bash
cd /caminho/origem
find . -type d -print0 | xargs -0 -I{} mkdir -p /caminho/destino/{}
```

- Entra na pasta de origem, lista todos os diretórios e recria a mesma estrutura em `destino`.

Outra forma usando `find -exec` (equivalente)

```bash
cd /caminho/origem
find . -type d -exec sh -c 'for d; do mkdir -p "/caminho/destino/$d"; done' sh {} +
```

## Windows — método nativo (robocopy)

```powershell
robocopy "C:\caminho\origem" "D:\caminho\destino" /e /xf *.*
```
exemplo: robocopy "E:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap" "D:\backup\AreaOmniTechTIRoadmap_structure" /e /xf *.*
exemplo: robocopy . "D:\backup\AreaOmniTechTIRoadmap_structure" /e /xf *.*

- `robocopy` com `/e` copia todas as subpastas (inclui vazias). `/xf *.*` exclui todos os arquivos, resultando apenas na criação das pastas.

Alternativa PowerShell (mais explicativa)

```powershell
$src='C:\caminho\origem'
$dst='D:\caminho\destino'
New-Item -ItemType Directory -Path $dst -Force
Get-ChildItem -Path $src -Directory -Recurse | ForEach-Object {
	$rel = $_.FullName.Substring($src.Length).TrimStart('\\')
	$target = Join-Path $dst $rel
	New-Item -ItemType Directory -Path $target -Force
}
```

- Cria o diretório de destino e, para cada diretório encontrado na origem, constrói o caminho relativo e cria a pasta correspondente no destino.

Exemplo prático usando este repositório (apenas ilustrativo)

```bash
# Supondo que você queira copiar só a estrutura de 'learn' para D:\backup\learn
rsync -a -f"+ */" -f"- *" "learn/" "D:/backup/learn/"
```

Notas rápidas
- Sempre teste com caminhos de exemplo antes de rodar em dados críticos.
- Em Windows, prefira `robocopy` para eficiência; em sistemas Unix-like, `rsync` é o mais simples e confiável.

Se quiser, aplico estes exemplos diretamente no arquivo aberto ou executo um teste simulado com caminhos do seu workspace.