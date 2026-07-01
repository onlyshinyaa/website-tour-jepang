@echo off
title Server Website Tour Jepang
echo ===================================================
echo     MEMULAI SERVER LOKAL WEBSITE TOUR JEPANG
echo ===================================================
echo.

echo Mencari IP Address Wi-Fi Anda...
:: Menggunakan PowerShell untuk mendapatkan IP Wi-Fi secara spesifik dan akurat
for /f "usebackq tokens=*" %%a in (`powershell -NoProfile -Command "Get-NetIPAddress -InterfaceAlias 'Wi-Fi' -AddressFamily IPv4 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty IPAddress"`) do (
    set IP=%%a
)

:: Jika IP Wi-Fi tidak ditemukan, cari IP adapter aktif lainnya (mengabaikan IP virtual VirtualBox)
if "%IP%"=="" (
    for /f "usebackq tokens=*" %%a in (`powershell -NoProfile -Command "Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '192.168.56.*' } | Select-Object -First 1 -ExpandProperty IPAddress"`) do (
        set IP=%%a
    )
)

echo Server akan segera aktif!
echo.
echo ===================================================
echo  - Akses dari Komputer/Laptop: http://localhost:8000
echo  - Akses dari HP Anda:         http://%IP%:8000
echo ===================================================
echo.
echo (JANGAN tutup jendela ini selama Anda membuka website di HP)
echo.

:: Menjalankan server menggunakan Node.js (http-server) melalui cmd.exe dengan cache dinonaktifkan (-c-1)
cmd /k "npx -y http-server -c-1 -p 8000"


