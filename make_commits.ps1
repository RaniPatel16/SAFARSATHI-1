git add .
git commit -m "Update project files and UI changes"

for ($i = 1; $i -lt 50; $i++) {
    $date = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    "Commit activity $i at $date" | Out-File -FilePath commit_activity.txt -Append
    git add commit_activity.txt
    git commit -m "Activity commit $i"
}
git push origin main
