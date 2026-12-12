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

## Use the server.key to create the certificate
```shell
openssl req -new -x509 -key servey.key -out server.crt -days 3650
```
fill this form 
![[Pasted image 20261206224956.png]]
after filling the form you will get the certificate
![[Pasted image 20261206225123.png]]
this will create the 
***server.crt*** file (The image has an error)
![[Pasted image 20261206225248.png]]

## Upload the server.crt to saleforce 
![[Pasted image 20261206225513.png]]

## Fill the basic form in salesforce 
![[Pasted image 20261206225625.png]]

## Give the correct access
![[Pasted image 20261206230054.png]]

# Change the policies
![[Pasted image 20261206230646.png]]
We need to include that we want the system admins to be able to use this

and relax the ip restrictions 
![[Pasted image 20261206230733.png]]

# Get the consumer key and secret
Still on ***Manage External Client Apps***  go to: 
Settings > App Settings
![[Pasted image 20261206231003.png]]

You will receive an email 
![[Pasted image 20261206231034.png]]

Now you will get the cosumer keys and cosumer secret in a different tab, just copy and paste the cosumer keys in the .env

**YOU NEED THE CODE THAT IS STORED HERE**
AND A .ENV like this: 
```
SF_USERNAME="User@test.com"
SF_CONSUMER_KEY="Consumer key in your external client app"
SF_LOGIN_URL="https://login.salesforce.com"
SF_SANDBOX=false
SF_HOME_URL="https://orgfarm-104915ccd4-dev-ed.develop.lightning.force.com/"
SF_PRIVATE_KEY_PATH=cert/server.key
```