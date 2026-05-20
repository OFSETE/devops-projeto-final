@echo off
echo Inicializando repositorio local...
git init
echo.
echo Adicionando arquivos...
git add .
echo.
echo Fazendo commit...
git commit -m "feat: initial commit - projeto fullstack DevOps completo"
echo.
echo Renomeando branch para main...
git branch -M main
echo.
echo Adicionando repositório remoto...
git remote add origin https://github.com/OFSETE/devops-projeto-final.git
echo.
echo Fazendo upload para o GitHub...
git push -u origin main
echo.
echo Concluido! Pressione qualquer tecla para fechar.
pause
