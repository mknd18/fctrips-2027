# Setup MongoDB on Ubuntu VPS server

Production-ready guide on how to install MongoDB on an Ubuntu VPS server, secure it, create a database user, and access it from a Mac system. This guide is intended for developers and system administrators deploying MongoDB in a secure remote environment.

## Step 1: Install MongoDB on Ubuntu VPS

### 1.1 Update your package list

```sh
sudo apt update && sudo apt upgrade -y
```

### 1.2 Import the MongoDB public GPG key

```sh
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | \
  sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg \
  --dearmor
```

### 1.3 Add the MongoDB repository

```sh
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu $(lsb_release -cs)/mongodb-org/7.0 multiverse" | \
  sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
```

### 1.4 Install MongoDB

```sh
sudo apt update
sudo apt install -y mongodb-org
```

### 1.5 Start and enable MongoDB service

```sh
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 1.6 Check the MongoDB status

```sh
sudo systemctl status mongod
```

## Step 2: Secure MongoDB for Remote Access

By default, MongoDB only listens on localhost. You need to configure it to allow remote access and secure it using authentication.

### 2.1 Allow remote access

Open the config file:

```sh
sudo nano /etc/mongod.conf
```

Find the net section and update it like this:

```yaml
net:
  port: 27017
  bindIp: 127.0.0.1,<YOUR_SERVER_IP>
```

Replace <YOUR_SERVER_IP> with your actual VPS IP address (e.g., 192.168.1.100 or your public IP).

### 2.2 Enable authentication

Still in mongod.conf, find or add the security section:

```sh
security:
  authorization: enabled
```

Save and exit (Ctrl+O, Enter, Ctrl+X).

### 2.3 Restart MongoDB

```sh
sudo systemctl restart mongod
```

## Step 3: Create MongoDB Admin User

### 3.1 Access Mongo shell locally

```sh
mongosh
```

### 3.2 Switch to the admin database

```sh
use admin
```

### 3.3 Create an admin user

```js
db.createUser({
  user: "adminUser",
  pwd: "<PASSWORD>",
  roles: [{ role: "userAdminAnyDatabase", db: "admin" }],
});
```

### 3.4 Exit the shell

```sh
exit
```

## Step 4: Create a Database and User

### 4.1 Reconnect using authentication

```sh
mongosh -u adminUser -p '<PASSWORD>' --authenticationDatabase admin
```

### 4.2 Create your application database and user

```js
use myappdb

db.createUser({ user: "appUser", pwd: "<PASSWORD>", roles: [ { role: "readWrite", db: "myappdb" } ]})

```

## Step 5: Configure Firewall (UFW)

If you’re using UFW (Ubuntu Firewall):

### 5.1 Allow MongoDB port (27017) only from your Mac’s IP

```sh
sudo ufw allow from <YOUR_MAC_IP> to any port 27017
```

Note: this useful when local system have static ip not dynamic ip

**Example:**

```sh
sudo ufw allow from 203.0.113.5 to any port 27017
```

Then enable UFW if not already:

```sh
sudo ufw enable
sudo ufw status
```

## Step 6: Access MongoDB from Mac

### 6.1 Install MongoDB on your Mac (if needed)

```sh
brew tap mongodb/brew
brew install mongodb-community@7.0
```

### 6.2 Connect using Mongo Shell

```sh
mongosh "mongodb://appUser:<PASSWORD>@<VPS_IP>:27017/myappdb?authSource=admin"
```

**Example**-

```sh
mongosh "mongodb://appUser:<PASSWORD>@123.45.67.89:27017/myappdb?authSource=admin"
```

#### Optional: Use MongoDB Compass GUI

MongoDB Compass is a visual client for MongoDB.

**To connect**:

- Hostname: VPS_IP (e.g., 123.45.67.89)
- Port: 27017
- Authentication: Username/Password
- Username: appUser
- Password: `<PASSWORD>`
- Authentication DB: admin
- Default DB: myappdb

## Security Best Practices

- Use strong passwords and avoid reusing credentials.
- Restrict firewall access to only trusted IPs (like your office/home).
- Use SSL/TLS for encrypted connections in production.
- Create roles with least privilege — avoid giving readWriteAnyDatabase to all users.
- Backup your MongoDB data regularly.

## Step-by-step guide for creating users for database

Here’s a step-by-step guide to create different MongoDB users for different databases, ideal for apps with isolated access per service or environment (e.g., blog, admin panel, analytics).

### 🎯 Goal

Create:

- A separate user for each database
- With access only to their respective DBs
- Using authentication for security

### Prerequisites

- MongoDB is installed and running (mongod)
- Authentication is enabled in /etc/mongod.conf:

```yaml
security:
  authorization: enabled
```

- You have access to the mongosh shell
- An admin user already exists

### 👣 Step-by-Step Guide

#### 1. Login as the admin user

```sh
mongosh -u adminUser -p '<PASSWORD>' --authenticationDatabase admin
```

Note: Replace with your actual adminUser and password.

#### 2. Create a user for blogdb

```js
use blogdb

db.createUser({ user: "blogUser", pwd: "<PASSWORD>", roles: [ { role: "readWrite", db: "blogdb" } ]})

```

**Note**: This user can only read/write to blogdb.

#### 3. Create a user for admindb

```js
use admindb

db.createUser({user: "adminAppUser",pwd: "<PASSWORD>",roles: [ { role: "readWrite", db: "admindb" } ]})

```

#### 4. Create a user for analyticsdb

```js
use analyticsdb

db.createUser({user: "analyticsUser",pwd: "<PASSWORD>",roles: [ { role: "readWrite", db: "analyticsdb" } ]})

```

### Verify Users

To list users for a database:

```js
use blogdb
db.getUsers()
```

You can also check:

```js
use admin
db.system.users.find().pretty()
```

### Role Reference

| Role      | Access              |
| --------- | ------------------- |
| read      | Only read from DB   |
| readWrite | Read + write        |
| dbAdmin   | Schema/view indexes |
| userAdmin | Manage users        |

### 🧪 Test Login for Each User

**Test blogUser**:

```sh
mongosh -u blogUser -p '<PASSWORD>' --authenticationDatabase blogdb
```

Then try:

```js
use blogdb
db.test.insertOne({ title: "Test Post" })
```

Success means the user has correct permissions.

### Tips for Production

- Use strong passwords or integrate with an auth provider
- Assign least privileges — don’t give admin access unnecessarily
- Use TLS for encrypted remote connections
- Backup admin credentials securely

## Step-by-Step: Connect MongoDB on VPS to MongoDB Compass (Macbook)

### Step 1: Ensure MongoDB is Running on the VPS

SSH into your server:

```sh
ssh root@<your-vps-ip>
```

Check MongoDB is running:

```sh
sudo systemctl status mongod

```

If it’s running, continue. Otherwise:

```sh
sudo systemctl start mongod
```

### Step 2: Bind MongoDB to localhost only (for secure tunnel)

Edit MongoDB config:

```sh
sudo nano /etc/mongod.conf
```

Find and ensure this section exists:

```yaml
net:
  port: 27017
  bindIp: 127.0.0.1
```

This restricts MongoDB access to local connections only — perfect for SSH tunneling.

Restart MongoDB:

```sh
sudo systemctl restart mongod
```

### Step 3: Open SSH Tunnel from your Mac

On your Mac, run the following command:

```sh
ssh -N -L 27017:localhost:27017 root@<your-vps-ip>
```

Example:

```sh
ssh -N -L 27017:localhost:27017 root@82.25.108.207
```

Explanation:

- -N: Do not execute a command on the remote system.
- -L: Forward local port 27017 to remote server’s localhost:27017.

This command keeps the terminal session open — it’s acting as a bridge.

Keep this terminal open while you use MongoDB Compass.

### Step 4: Open MongoDB Compass on Mac

1. Open Compass
2. Use the following connection URI:

```sh
mongodb://<username>:<PASSWORD>@localhost:27017/?authSource=admin
```

Example:

```sh
mongodb://MukeshFCTRIPS:<PASSWORD>@localhost:27017/?authSource=admin
```

Don’t forget to URL encode special characters like @ in your password:

- @ → %40
- : → %3A

So:

```sh
mongodb://MukeshFCTRIPS:<PASSWORD>@localhost:27017/?authSource=admin
```

### Step 5: Test the Connection

Click “Connect” and if all goes well, you should see your MongoDB instance and its databases 🎉

### Why SSH Tunneling?

- No need to expose MongoDB publicly
- Keeps MongoDB binded to localhost
- Avoids firewall/network issues on dynamic IP setups

## Admin

```js
db.createUser({
  user: "adminUser",
  pwd: "<PASSWORD>",
  roles: [{ role: "userAdminAnyDatabase", db: "admin" }],
});
```

**Password**: `<PASSWORD>`

### Admin login

```sh
mongosh -u MukeshFCTRIPS -p '<PASSWORD>' --authenticationDatabase admin
```

## Romingo

```sh
use romingoDB

# Delete user
db.dropUser("MukeshRomingo")

#Create User for romingoDB DB
db.createUser({user: "MukeshRomingo",pwd: "<PASSWORD>",roles: [ { role: "readWrite", db: "romingoDB" } ]})
```

### MongoDB Connection URL (Romingo)

```sh
mongodb://MukeshRomingo:<PASSWORD>@localhost:27017/?authSource=romingoDB
```

## FCTRIPS

```sh
use fctrips-db

#Create User for ctrips-db DB
db.createUser({user: "MukeshFCT",pwd: "<PASSWORD>",roles: [ { role: "readWrite", db: "fctrips-db" } ]})
```

### MongoDB Connection URL (FCTRIPS)

```sh
mongodb://MukeshFCT:<PASSWORD>@localhost:27017/?authSource=fctrips-db
```

```sh
mongodb://MukeshFCTRIPS:<PASSWORD>@localhost:27017/?authSource=admin
```

---

## Connect MongoDB with Compass GUI Tool (FCTRIPS)

### Step 1: Enter following commad in terminal

```sh
ssh -N -L 27017:localhost:27017 root@82.25.108.207
```
