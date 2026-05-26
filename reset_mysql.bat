@echo off
echo Stopping MySQL service...
net stop MySQL80

echo Starting MySQL in safe mode...
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysqld.exe" --skip-grant-tables --user=mysql

echo MySQL is now running in safe mode.
echo In another command prompt, run:
echo mysql -u root
echo Then execute: UPDATE mysql.user SET authentication_string = PASSWORD('newpassword') WHERE User = 'root';
echo FLUSH PRIVILEGES;
echo EXIT;

pause