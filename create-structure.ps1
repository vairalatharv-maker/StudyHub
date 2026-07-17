# ================================
# StudyHub Project Structure Creator
# ================================

Write-Host "Creating StudyHub Folder Structure..." -ForegroundColor Cyan

# Root
$folders = @(
"client",
"client\public",
"client\src",
"client\src\assets",
"client\src\assets\images",
"client\src\assets\icons",
"client\src\components",
"client\src\context",
"client\src\hooks",
"client\src\pages",
"client\src\services",
"client\src\utils",

"server",
"server\config",
"server\controllers",
"server\middleware",
"server\models",
"server\routes",
"server\uploads",
"server\uploads\pdf",
"server\tests",
"server\utils",

"admin",
"admin\public",
"admin\src",
"admin\src\components",
"admin\src\pages"
)

foreach ($folder in $folders) {
    if (!(Test-Path $folder)) {
        New-Item -ItemType Directory -Path $folder | Out-Null
        Write-Host "[Created] $folder" -ForegroundColor Green
    }
}

$files = @(

# Client
"client\index.html",
"client\package.json",
"client\vite.config.js",

"client\src\App.jsx",
"client\src\App.css",
"client\src\main.jsx",
"client\src\index.css",

"client\src\components\Navbar.jsx",
"client\src\components\Footer.jsx",
"client\src\components\Hero.jsx",
"client\src\components\SearchBar.jsx",
"client\src\components\Loader.jsx",
"client\src\components\NoteCard.jsx",
"client\src\components\CategoryCard.jsx",
"client\src\components\Pagination.jsx",
"client\src\components\ProtectedRoute.jsx",
"client\src\components\Breadcrumb.jsx",
"client\src\components\Button.jsx",
"client\src\components\Input.jsx",
"client\src\components\Modal.jsx",
"client\src\components\Sidebar.jsx",

"client\src\context\AuthContext.jsx",
"client\src\context\ThemeContext.jsx",

"client\src\services\api.js",
"client\src\services\authService.js",
"client\src\services\noteService.js",
"client\src\services\paymentService.js",

"client\src\utils\helpers.js",
"client\src\utils\constants.js",
"client\src\utils\formatDate.js",
"client\src\utils\storage.js",

# Server
"server\server.js",
"server\package.json",
"server\.env",
"server\.env.example",
"server\.gitignore",

"server\config\db.js",
"server\config\cloudinary.js",
"server\config\razorpay.js",

# Admin
"admin\package.json",
"admin\vite.config.js",
"admin\index.html",
"admin\src\App.jsx",
"admin\src\main.jsx",
"admin\src\index.css",

# Root
"README.md"
)

foreach ($file in $files) {
    if (!(Test-Path $file)) {
        New-Item -ItemType File -Path $file | Out-Null
        Write-Host "[Created] $file" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "===================================" -ForegroundColor Cyan
Write-Host " StudyHub Structure Ready ✔" -ForegroundColor Green
Write-Host "===================================" -ForegroundColor Cyan