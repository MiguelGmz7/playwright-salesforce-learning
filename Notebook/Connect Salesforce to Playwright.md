#setup 

# Go to external client app manager as a system administrator 
![[Pasted image 20261206224047.png]]

# Enable OAuth Settings
![[Pasted image 20261206224151.png]]
# Enable JWT Bearer Flow
![[Pasted image 20261206224234.png]]
## How to create the certificate 
go to your playwright project and run this in the terminal
```shell
mdkir cert
openssl genrsa -out server.key 2048
```
this will be staying in the local, it will create a server.key

now you need to use the server.key to create the certificate
```shell
openssl req -new -x509 -key servey.key -days 3650
```
fill this form 
![[Pasted image 20261206224956.png]]
