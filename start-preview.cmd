@echo off
set "PATH=C:\Users\QBS-OM\AppData\Local\OpenAI\Codex\runtimes\cua_node\789504f803e82e2b\bin;C:\Windows\System32;C:\Windows;%PATH%"
cd /d "%~dp0"
"C:\Users\QBS-OM\AppData\Local\OpenAI\Codex\runtimes\cua_node\789504f803e82e2b\bin\npm.cmd" run dev -- --hostname 127.0.0.1 --port 3000
