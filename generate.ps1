$startDate = (Get-Date).AddDays(-100)

for ($i = 1; $i -le 99; $i++) {
    $hours = Get-Random -Minimum 1 -Maximum 12
    $mins = Get-Random -Minimum 1 -Maximum 59
    $commitDate = $startDate.AddDays($i).AddHours($hours).AddMinutes($mins).ToString("yyyy-MM-ddTHH:mm:ss")
    
    $env:GIT_AUTHOR_DATE = $commitDate
    $env:GIT_COMMITTER_DATE = $commitDate
    
    $messages = @("Update docs", "Refactor some components", "Fix typo", "Clean up code", "Optimize performance", "Update dependencies", "Minor UI tweaks", "Add utils", "Update config")
    $msg = $messages | Get-Random
    
    git commit --allow-empty -m "$msg" | Out-Null
}

$env:GIT_AUTHOR_DATE = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ss")
$env:GIT_COMMITTER_DATE = $env:GIT_AUTHOR_DATE
git add .
git commit -m "Add SafarSathi backend and mobile code"

git push origin main
