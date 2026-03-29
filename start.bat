@echo off
echo ========================================
echo   AI 海龟汤游戏 - 启动脚本
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] 检查 Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到 Node.js
    echo 请先安装 Node.js: https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js 已安装

echo.
echo [2/3] 安装依赖...
call npm install
if errorlevel 1 (
    echo [错误] 依赖安装失败
    pause
    exit /b 1
)
echo [OK] 依赖安装完成

echo.
echo [3/3] 启动开发服务器...
echo 请访问: http://localhost:5173
echo 按 Ctrl+C 停止服务器
echo.
call npm run dev

pause