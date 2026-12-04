# Script Vars
APP_DIR=~/gbs-sh
DEPLOY_DIR=~/gbs-sh-deployed
# Build and run the nextjs webserver in standalone mode
cd $APP_DIR

# Make sure to run aktual node version from .nvmrc
nvm use

# Install all needed npm packages and 
# then generate the prisma client sources as postinstall
npm install