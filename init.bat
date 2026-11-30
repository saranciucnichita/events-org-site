start cmd.exe /k "%USERPROFILE%\Desktop\mariadb-12.3.4-winx64\bin\mariadbd.exe --console"
cd %USERPROFILE%\Downloads\events-org-site\frontend
start cmd.exe /k "pnpm run dev"
cd ..\nestjs-prisma
start cmd.exe /k "pnpm run init"