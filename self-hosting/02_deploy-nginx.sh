#!/bin/bash

# Script Vars
APP_DIR=~/gbs-sh

cd $APP_DIR

# Install Nginx
sudo apt install nginx -y

# Remove old Nginx config (if it exists)
sudo rm -f /etc/nginx/sites-available/$APP_DIR
sudo rm -f /etc/nginx/sites-enabled/$APP_DIR