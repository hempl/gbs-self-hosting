# Script Vars
APP_DIR=~/gbs-self-hosting
# Build and run the nextjs webserver in standalone mode
cd $APP_DIR

# Make sure to run aktual node version from .nvmrc
nvm use

# Install all needed npm packages and 
# then generate the prisma client sources as postinstall
npm install

# To be done