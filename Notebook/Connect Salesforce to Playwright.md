#setup 

# Go to external client app manager as a system administrator 
![[Pasted image 20261206224047.png]]

# Enable OAuth Settings
![[Pasted image 20261206224151.png]]
# Enable JWT Bearer Flow
![[Pasted image 20261206224234.png]]
## How to create the certificate 
go 
```shell
mdkir cert
openssl genrsa -out server.key 2048

```
