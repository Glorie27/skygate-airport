#!/usr/bin/env pwsh
# SkyGate Airport Prototype - Deployment Script
# This script automates deployment to multiple platforms

$projectName = "skygate-airport"
$projectPath = "C:\Users\PC\airport-prototype"

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "SkyGate Airport - Deployment Tool" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Display options
Write-Host "Deployment Options:" -ForegroundColor Yellow
Write-Host "1. Local Server (Python)" -ForegroundColor Green
Write-Host "2. Local Server (Node.js)" -ForegroundColor Green
Write-Host "3. GitHub Pages Setup" -ForegroundColor Blue
Write-Host "4. Netlify Setup" -ForegroundColor Magenta
Write-Host "5. Vercel Setup" -ForegroundColor Magenta
Write-Host "6. Create ZIP for submission" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Select deployment option (1-6)"

switch($choice) {
    "1" {
        Write-Host "Starting Python HTTP Server on port 8080..." -ForegroundColor Green
        cd $projectPath
        python -m http.server 8080
        Write-Host "Server running at http://localhost:8080" -ForegroundColor Cyan
    }
    "2" {
        Write-Host "Starting Node.js HTTP Server on port 8080..." -ForegroundColor Green
        cd $projectPath
        npx http-server -p 8080
        Write-Host "Server running at http://localhost:8080" -ForegroundColor Cyan
    }
    "3" {
        Write-Host "GitHub Pages Deployment Instructions:" -ForegroundColor Yellow
        Write-Host @"
1. Install Git if not already installed
2. Initialize Git in project directory:
   cd $projectPath
   git init
   git add .
   git commit -m "Initial SkyGate Airport Prototype"

3. Create a new repository on GitHub.com named "$projectName"

4. Push local repository:
   git remote add origin https://github.com/YOUR_USERNAME/$projectName.git
   git branch -M main
   git push -u origin main

5. Enable GitHub Pages:
   - Go to repository Settings
   - Scroll to Pages
   - Select Main branch as source
   - Save

6. Your site will be live at:
   https://YOUR_USERNAME.github.io/$projectName

For more details: https://docs.github.com/en/pages
"@ -ForegroundColor Cyan
        Write-Host "Copy-paste the above commands to deploy!" -ForegroundColor Green
    }
    "4" {
        Write-Host "Netlify Deployment Instructions:" -ForegroundColor Yellow
        Write-Host @"
1. Visit https://app.netlify.com/signup
2. Sign up with GitHub/Google/Email
3. Click "Add new site" → "Deploy manually"
4. Drag and drop the '$projectPath' folder
5. Your site will be live instantly!

For continuous deployment:
- Connect GitHub repository
- Select main branch
- Netlify auto-deploys on push

Free SSL certificate included!
Visual instructions: https://www.netlify.com/blog/2016/09/29/a-step-by-step-guide-deploying-a-static-site/
"@ -ForegroundColor Cyan
    }
    "5" {
        Write-Host "Vercel Deployment Instructions:" -ForegroundColor Yellow
        Write-Host @"
1. Visit https://vercel.com/signup
2. Sign in with GitHub account
3. Click "New Project"
4. Import from GitHub (select your $projectName repo)
5. Click Deploy - Done!

Auto-re-deployment on every push to main branch.

Dashboard: https://vercel.com/dashboard
Free tier includes: Custom domains, SSL, CI/CD
"@ -ForegroundColor Cyan
    }
    "6" {
        $zipName = "$projectName-$(Get-Date -Format 'yyyy-MM-dd').zip"
        $zipPath = "$projectPath\..\$zipName"
        
        Write-Host "Creating ZIP archive: $zipName" -ForegroundColor Green
        Compress-Archive -Path $projectPath -DestinationPath $zipPath -Force
        
        Write-Host "✓ Archive created at: $zipPath" -ForegroundColor Green
        Write-Host "Ready for submission!" -ForegroundColor Cyan
    }
    default {
        Write-Host "Invalid option selected" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "For support, visit: https://github.com/YOUR_USERNAME/$projectName" -ForegroundColor Cyan
