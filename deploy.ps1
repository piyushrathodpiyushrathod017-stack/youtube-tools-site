param([string]$Message = "Update site")

Write-Host "🚀 Deploying to Netlify..." -ForegroundColor Green

git add .
git commit -m $Message
git push origin main

& "C:\Users\Piyush\AppData\Roaming\npm\netlify.cmd" deploy --prod --dir="."

Write-Host "✅ Deploy complete!" -ForegroundColor Green
