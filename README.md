# urbannest-realestate-project
This project is related to frontend - svelte, backend-nodejs with out docker as of now in future, docker will be used for running  microservices 

Phase 1: Initialize Project Directory Structure
    Open your terminal in Codespaces and run these commands to create the folder hierarchy:

Bash
# 1. Create root folder structure
    mkdir -p urbannest-platform/services/user-service
    mkdir -p urbannest-platform/services/property-service/models
    mkdir -p urbannest-platform/services/inquiry-service

# 2. Navigate into the property-service folder
    cd urbannest-platform/services/property-service


Phase 2: Install Property Service Dependencies
    Inside urbannest-platform/services/property-service, run:

Bash
    npm init -y
    npm install express mongoose dotenv cors express-validator
    npm install --save-dev nodemon
Now update your package.json inside services/property-service so you can use npm run dev:

    {
        "name": "property-service",
        "version": "1.0.0",
        "main": "server.js",
        "scripts": {
            "start": "node server.js",
            "dev": "nodemon server.js"
        },
        "dependencies": {
            "cors": "^2.8.5",
            "dotenv": "^16.4.5",
            "express": "^4.19.2",
            "express-validator": "^7.0.1",
            "mongoose": "^8.3.0"
        },
        "devDependencies": {
            "nodemon": "^3.1.0"
        }
    }