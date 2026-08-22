Aqui está o conteúdo formatado em Markdown (.md), focado em um guia prático para criar e executar um script Bash de automação (limpeza de arquivos).🚀 Automation with Bash ScriptingGuide: Write and Execute a File Cleanup ScriptThis guide covers the essentials of creating a Bash script to automate tasks, using a File Cleanup tool as a practical example.


1. Creating the Script FileFirst, create a new file with the .sh extension.Bashtouch cleanup.sh
2. Writing the ScriptOpen the file in your favorite editor (Nano, Vim, or VS Code) and add the following code:Bash#!/bin/bash

# ============================================================
# SCRIPT: automate_cleanup.sh
# DESCRIPTION: Deletes files older than X days and clears cache.
# ============================================================

# Define the directory to clean (Example: Downloads folder)
TARGET_DIR="$HOME/Downloads"
DAYS_OLD=7

echo "Starting cleanup in: $TARGET_DIR"

# Check if directory exists
if [ -d "$TARGET_DIR" ]; then
    # Find and delete files older than X days
    find "$TARGET_DIR" -type f -mtime +$DAYS_OLD -delete
    echo "✅ Files older than $DAYS_OLD days have been removed."
else
    echo "❌ Error: Directory $TARGET_DIR not found."
    exit 1
fi

echo "Cleanup complete! 🚀"
🔍 Script Breakdown:#!/bin/bash: The Shebang, telling the system to use the Bash interpreter.TARGET_DIR: Variable storing the path we want to clean.find ... -mtime +7 -delete: Searches for files modified more than 7 days ago and deletes them.3. Giving Execution PermissionsBy default, new files are not executable. You must change the permissions:Bashchmod +x cleanup.sh
4. Executing the ScriptYou can now run the script using one of the following commands:Option A (Directly):Bash./cleanup.sh
Option B (Specifying Bash):Bashbash cleanup.sh
⏰ 5. Bonus: Automating with Cron (Optional)If you want this script to run automatically every Sunday at midnight, add it to your crontab:Open crontab editor: crontab -eAdd this line at the end:Code snippet0 0 * * 0 /home/your_user/cleanup.sh
💡 Summary ChecklistStepCommand1. Createtouch script.sh2. Editnano script.sh3. Permissionschmod +x script.sh4. Run./script.sh