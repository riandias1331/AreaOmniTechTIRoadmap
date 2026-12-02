macos:
    - task: "Navigate directories"
      completed: false
      commands:
        - "cd nome_da_pasta"
        - "ls"
        - "ls -al"
        - "mkdir nova_pasta"

    - task: "Create and delete files"
      completed: false
      commands:
        - "touch novo_arquivo.txt"
        - "rm arquivo.txt"
        - "rm -r pasta"

    - task: "Modify permissions with chmod and sudo"
      completed: false
      commands:
        - "chmod +x script.sh"
        - "chmod 755 arquivo"
        - "sudo comando"
        - "sudo softwareupdate -l"

    - task: "Monitor processes"
      completed: false
      commands:
        - "ps aux"
        - "top"
        - "kill PID"
        - "Activity Monitor"  # via interface gráfica

    - task: "Write a simple Bash script"
      completed: false
      commands:
        - |
          echo '#!/bin/bash' > meu_script.sh
          echo 'echo \"Olá, mundo!\"' >> meu_script.sh
          chmod +x meu_script.sh
          ./meu_script.sh

    - task: "Set up environment variables"
      completed: false
      commands:
        - 'export MINHA_VAR="valor"'
        - 'echo $MINHA_VAR'
        - 'echo "export MINHA_VAR=valor" >> ~/.zshrc'

    - resource: "Apple Developer - Terminal User Guide"
      completed: false
      link: "https://developer.apple.com/library/archive/documentation/OpenSource/Conceptual/ShellScripting/"

    - resource: "macOS Terminal Cheat Sheet"
      completed: false
      link: "https://ss64.com/osx/"

    - resource: "Zsh and Homebrew setup guide"
      completed: false
      link: "https://brew.sh/"

