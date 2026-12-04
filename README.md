# Self Hosting GBS with Nginx

This repo shows how to deploy GBS (Ganeshyoga Booking System, a Next.js app) on an Ubuntu Linux server using Nginx as reverse proxy.

## Prerequisites

1. Purchase a domain name
2. Purchase a Linux Ubuntu server (e.g. [hetzner]https://www.hetzner.com)
   **Important Hint!** You need at least **2GB** memory/heap!
3. Create an `A` DNS record pointing to your server IPv4 address
4. Setup a PostgresSQL DB server (local hosted or cloud service, e.g. [supabase]https://supabase.com/)
5. Setup an account at an email server providers with React-Email integration.

# Setup Supabase Account and DB

Use the Postgres DB Service of Supabase only! There are other services offered by Supabase we don't need.

1. Create account at https://supabase.com/
2. Create a new project, e.g. "gbs"
3. Generate password and store it to your "KeePass" or whatever secrets app/DB you use.
4. Choose Region "Central EU (Frankfurt)"
5. Create the project.
6. Go to connect to your project copy your "Connection String". Replace [YOUR-PASSWORD] with the password above.
7. Create an `.env` and add `DIRECT_URL="<connection string with password from above>"`.
8. Then go to "ORMs" tab, select "Prisma tool" and copy `DATABASE_URL="postgres://postgres..."`to the `.env`file as well.

```
# Connect to Postgres via the shared transaction-mode pooler (IPv4-only)
DATABASE_URL="postgresql://postgres.ugyxxxxxxxxxxjjuxkoi:[YOUR-PASSWORD]@aws-0-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Connect to Postgres via the shared session-mode pooler (used for migrations)
DIRECT_URL="postgresql://postgres.ugyxxxxxxxxxxjjuxkoi:[YOUR-PASSWORD]@aws-0-eu-west-1.pooler.supabase.com:5432/postgres"
```

9. Make sure that `.env`is listed in your `.gitignore`file. `.env`should never be on gitHub, because all the secrets in it are read by agents with seconds.
   10.Setup of database schema is done during **Web App Build** phase (see below).

# Setup React-Email Account and configure your DNS with your Email

You can use the Resend email service to send emails from your domain to your GBS users.

1. Go to https://resend.com and create an account for yourself.
2. Login and go to the API Keys section.
3. Create an API Key and store it in your secrets store.
4. Add it to the .env file `RESEND_API_KEY="re_Vn*************************Xj"`

Next you have to setup your custom email domain.

1. On your resend account go to **Domains** and add your domain you use for GBS addressing, e.g. `book.ganeshyoga.de`. It's recommended to use a subdomain here, e.g. with prefix `app`: `app.ganeshyoga.de`.
2. After adding the domain you get the **DNS Records** displayed.
3. Please add these **DNS Records** (DKIM and SPF, DMARC optional) on your account of your domain provider, in my case **Cloudflare**, to send emails on your behalf in a secure way.
4. After this go back to **Resend** and click the button `I've added the records`. Now Resend is polling the DNS records if they are set properly.

# Rebuild Hetzner server from scratch

```
sudo apt update
apt upgrade
```

## Make sure that you work not on **root** but **gbsadmin**

First you'll need a non-root user with sudo privileges. (Don't use your root user for security reasons!)

```
adduser gbsadmin
# Let us add the <new-user> to the sudo group to get the sudo privileges.
usermod -aG sudo gbsadmin
# Now let us add SSH key for the new user so that next time we can connect to droplet using <new-user>
# using SSH. Switch the user from root to using,
su - <newuser>
# Create a directory .ssh into home dir. Change permissions for that dir. Follow the commands,
sudo mkdir ~/.ssh
sudo chmod 700 ~/.ssh
# Create a file named authorized_keys and paste your SSH key in there. Also change the permission for it.
sudo vi ~/.ssh/authorized_keys
sudo chmod 600 ~/.ssh/authorized_keys
```

You can now login your droplet using,

```bash
ssh <new-user>@<your-domain-name>
```

## Get the repo gbs-self-hosting

### Clone repo from public GitHub repository

`git clone https://github.com/hempl/gbs-self-hosting.git`

### Former private AWS CodeCommit repository

```
# install aws-cli
apt install unzip
curl -fsSL https://awscli.amazonaws.com/v2/install.sh | bash
## Ensure /root/.local/bin is on your PATH
## in .bashrc: export PATH=$PATH:/root/.local/bin
. ./.bashrc

# setup .gitconfig and .aws/config and .aws/certificate
# IMPORTANT HINT: You get these files transfered in a secure way!

# and clone repository gbs-self-hosting
git clone "https://git-codecommit.eu-central-1.amazonaws.com/v1/repos/gbs-self-hosting"

cp -r gbs-self-hosting/self-hosting .

cd gbs-self-hosting/self-hosting
bash 01_deploy-repo.sh

cd gbs-self-hosting
```

You should see the following files:

```
## eslint.config.mjs  next.config.ts  package-lock.json   prisma   public   self-hosting  tsconfig.json
globals.d.ts   package.json    postcss.config.mjs  prisma.config.ts  README.md  src
```

Copy self-hosting folder one level up and continue.

`cp -r self-hosting ..`

## Deploy and configure reverse-proxy (nginx)

```
cd ~/self-hosting
bash 02_deploy-nginx.sh
```

Fill in your domain name and email address.

```
vi 03_configure-nginx.sh
###
# Env Vars
DOMAIN_NAME="yourdomainname.com" # replace with your own
EMAIL="your.address@domain.com" # replace with your own
###

bash 03_configure-nginx.sh
### file missing: "/etc/letsencrypt/options-ssl-nginx.conf" failed (2: No such file or directory) in /etc/nginx/sites-enabled/gbs-self-hosting:17

### copy it from ~/self-hosting
mv '<slash>etc<slash>letsencrypt<slash>options-ssl-nginx.conf' options-ssl-nginx.conf
mv options-ssl-nginx.conf /etc/letsencrypt/

### start script again
bash 03_configure-nginx.sh
# ln: failed to create symbolic link '/etc/nginx/sites-enabled/gbs-self-hosting': File exists

rm /etc/nginx/sites-enabled/gbs-self-hosting
bash 03_configure-nginx.sh
```

Now nginx should be up and running!

## Build web app

### Create your .env file

```
cd ~/gbs-self-hosting
vi .env
```

```
# Connect to Supabase via connection pooling
DATABASE_URL="postgresql://postgres.####:#####@aws-0-eu-central-1.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection to the database. Used for migrations
DIRECT_URL="postgresql://postgres.###:###@aws-0-eu-central-1.pooler.supabase.com:5432/postgres"

RESEND_API_KEY="re_#################"
FROM_EMAIL_ADDRESS="no-reply@app.your-provided-domain.de"

# GBS configuration
GBS_SINGLE_ORG="true"
```

### Install node_modules and prisma/generated

```
apt install npm
### install nvm and follow instructions
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash

nvm install
nvm use
npm install

```

### Push prisma scheme and (optionally) run prisma seed script

```
npx prisma7 db push


# optional, if you have a seed script provided
npm run prisma-seed
```

### Replace Email-link domain in /src

```
vi src/utils/url.ts

your-provided-domain.com => your domain name

```

### Build the nextjs production server

```
npm run build
```

### Copy files for running standalone server on localhost:3000

```
rm -rf standalone
mv .next/standalone/ .
rm server.js
mv standalone/server.js .
```

### Run standalone server

```
node server.js
```

In any browser type in `your-provided-domain.com`. You should see:

![Screenshot 2026-11-18 at 20.16.12](assets/Screenshot%202026-11-18%20at%2020.16.12.png)

And the external interface (ganeshyoga-booking open area = your-provided-domain.com/goa):

![Screenshot 2026-11-18 at 20.17.35](assets/Screenshot%202026-11-18%20at%2020.17.35.png)

# Implement PM2 - Daemon Process Manager



# OLDSTUFF REWORK NEEDED Setup of GBS Infrastructure

1. **SSH into your server**:

   ```bash
   ssh root@your_server_ip
   ```

2. **Download this repository gbs-self-hosting**:

   ```bash
   git clone https://git-codecommit.eu-central-1.amazonaws.com/v1/repos/gbs-self-hosting
   ```

   **ToDo (HEM):** Move private AWS CodeCommit (git) repository to GitHub. At the moment you would have to install AWS cli, and modify the `.gitconfig` and `.aws/config`, `.aws/certificates` files in your `$HOME` directory on your local machine to get the git command above to work (see APPENDIX, AWS CodeCommit). I would have to setup a download-user in AWS IAM with very limited rigths if we don't switch to GitHub.

3. **Modify the variables within the deployment scripts in folder `self-hosting`**:

   ```bash
   cd gbs-self-hosting/self-hosting
   vi 01_deploy-repo.sh
   # You shouldn't have to change anything.

   vi 02_deploy-nginx.sh
   # You shouldn't have to change anything.

   vi 03_configure-nginx.sh
   DOMAIN_NAME="yourdomainname.com" # replace with your own
   EMAIL="your.address@domain.com" # replace with your own
   ```

4. **Run deployment scripts 01\_... to 03\_... in folder `self-hosting`**:

   ```bash
   cd gbs-self-hosting/self-hosting
   chmod +x *.sh
   ./01_deploy-repo.sh
   ./02_deploy-nginx.sh
   ./03_configure-nginx.sh
   ```

   - Clones this repository
   - Installs Nginx
   - Generates an SSL certificate
   - Sets up Nginx and configures HTTPS and rate limting

   If everything worked fine, you should be able to start locally a web-server on http://localhost:3000 and access it by typing in your domain address in any web browser.

   If you've got into trouble while executing the scripts above, you can rever to the chapter _**Fixes**_ at the end of this _**Readme**_.

# Run GBS webserver in standalone mode

This is a NextJS **typescript** project.

## Set Environment Variables

Create an **env** file called `.env` or `.env.local` or `.env.development` depending on your **NODE_ENV** value, for example, if your **NODE_ENV** value is development so you will create a `.env.development` file.

> NOTE: env files **SHOULD NOT** be versioned.

So in your env file put these variables over there (to be validated):

### Set multiple or single organizations mode

If environment variable GBS_SINGLE_ORG is set to "false" you are in multiple organizations mode. If GBS_SINGLE_ORG is not set or set to "true" you are in single organization mode (default).

- GBS_SINGLE_ORG="true"

### Connect to database via connection pooling

- DATABASE_URL=

### Direct connection to the database. Used for migrations

- DIRECT_URL=

### API Key for resend.com mailserver.

- RESEND*API_KEY="re*..."

## Installation

(Optional): install `nvm` and run `nvm use` in the root folder of this project.
It will show you a command to run, to install the specified node version. Then run `nvm use` again. Here is the link to nvm installation steps: https://github.com/nvm-sh/nvm#install--update-script

To install all necessary packages run `npm install` in the root folder of this project.

```
npm install
```

## Push the state from your Prisma schema to your database

First push the prisma schema in `prisma/prisma.schema` to your database.

```
npx prisma db push
```

Then you can seed your database with initial data objects by applying the seed script `prisma/seed.sh`.

## Run in dev mode (optional)

```
npm run dev
```

Page will be accessible under http://localhost:3000

## Build Next.js standalone application

```
cd /gbs-self-hosting

### install nvm (node version manager) then
> nvm use      # switches to version specified in .nvmrc
Found '/Users/$USER/gbs-self-hosting/.nvmrc' with version <24.12.0>
Now using node v24.12.0 (npm v11.17.0)
```

Once the deployment completes, your Next.js app will be available at:

```
http://your-provided-domain.com
```

# Fixes

### Missing njinx options file on /etc/letsencrypt/options-ssl-nginx.conf

```
# This file contains important security parameters. If you modify this file

# manually, Certbot will be unable to automatically provide future security

# updates. Instead, Certbot will print and log an error message with a path to

# the up-to-date file that you will need to refer to when manually updating

# this file.

ssl_session_cache shared:le_nginx_SSL:10m;
ssl_session_timeout 1440m;
ssl_session_tickets off;

ssl_protocols TLSv1.2 TLSv1.3;
ssl_prefer_server_ciphers off;

ssl_ciphers "ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384:ECDHE-ECDSA-CHACHA20-POLY1305:ECDHE-RSA-CHACHA20-POLY1305:DHE-RSA-AES128-GCM-SHA256:DHE-RSA-AES256-GCM-SHA384";
```

# Change source code

```
export const getBaseUrl = () => {
  const environment = process.env.NODE_ENV

  const baseUrl = environment === "development" ? "http://localhost:3000" : `https://your-provided-domain.com`
  return baseUrl
}
```
