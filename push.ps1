# ==========================================================================
# RASOI ROYALE - GITHUB UPLOAD AUTOMATION SCRIPT
# This script initializes Git, commits the files, configures your remote repository,
# and pushes the code to GitHub using the secure Windows Credential Manager.
# ==========================================================================

# Clear screen for readability
Clear-Host

Write-Host "==========================================================" -ForegroundColor Saffron
Write-Host "         🕌 RASOI ROYALE GITHUB DEPLOYMENT TOOL 🕌         " -ForegroundColor Yellow
Write-Host "==========================================================" -ForegroundColor Saffron
Write-Host ""

# 1. Ask for GitHub Username
$username = Read-Host "👉 Enter your GitHub Username"
if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Error "Username cannot be empty. Script aborted."
    Exit
}

$repoName = "rasoi-royale"
$gitPath = "C:\Program Files\Git\bin\git.exe"

# 2. Check if Git is installed
if (-not (Test-Path $gitPath)) {
    Write-Error "Git executable not found at $gitPath. Please install Git and try again."
    Exit
}

Write-Host ""
Write-Host "----------------------------------------------------------"
Write-Host "📢 IMPORTANT: Before continuing, open your browser and:"
Write-Host "1. Go to https://github.com/new"
Write-Host "2. Create a new repository named: $repoName"
Write-Host "3. Keep it PUBLIC"
Write-Host "4. Do NOT add a README, gitignore, or license (keep it empty)."
Write-Host "----------------------------------------------------------"
Write-Host ""
$confirm = Read-Host "Have you created the repository on GitHub? (Type 'y' to continue)"

if ($confirm -ne 'y') {
    Write-Host "Aborted. Please create the repository first and re-run this script." -ForegroundColor Red
    Exit
}

# 3. Initialize repository
Write-Host "`nInitializing local Git repository..." -ForegroundColor Cyan
& $gitPath init

# Set default branch to main
& $gitPath checkout -b main

# 4. Add files
Write-Host "Staging project files..." -ForegroundColor Cyan
& $gitPath add .

# 5. Commit
Write-Host "Creating initial commit..." -ForegroundColor Cyan
# Configure temporary local user details if not set
$userEmail = & $gitPath config --global user.email
if ([string]::IsNullOrWhiteSpace($userEmail)) {
    & $gitPath config user.email "student@bca.edu"
    & $gitPath config user.name "BCA Student"
}
& $gitPath commit -m "Initial commit: Premium Indian Restaurant Ordering System (MVC)"

# 6. Configure Remote
Write-Host "Configuring remote target URL..." -ForegroundColor Cyan
# Check if remote already exists, if so remove it
$remotes = & $gitPath remote
if ($remotes -contains "origin") {
    & $gitPath remote remove origin
}
& $gitPath remote add origin "https://github.com/$username/$repoName.git"

# 7. Push to GitHub
Write-Host "`n🚀 Pushing code to GitHub..." -ForegroundColor Green
Write-Host "💡 Note: A secure popup window may appear asking you to sign in to GitHub." -ForegroundColor Yellow
Write-Host "   Click 'Sign in with your browser' to authenticate securely in one click!" -ForegroundColor Yellow
Write-Host ""

& $gitPath push -u origin main

Write-Host "`n==========================================================" -ForegroundColor Green
Write-Host "🎉 SUCCESS! Your code has been uploaded to GitHub." -ForegroundColor Green
Write-Host "🔗 Your repository URL: https://github.com/$username/$repoName" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Green
Write-Host ""
