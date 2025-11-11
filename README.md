npm init -y
npm i express mongoose multer express-validator dotenv cors helmet morgan
npm install --save-dev nodemon


npm server.js


api 
Base URL: http://localhost:5000/api

    GET /states
        curl http://localhost:5000/api/states = Returns list of states with cities.

    GET /cities?state=Uttar%20Pradesh
        curl "http://localhost:5000/api/cities?state=Uttar%20Pradesh"

    GET /cities?trial=true or GET /trial-cities
        Returns grouped list of states with cities that are marked as trial centers.

    POST /players — Register player (individual only)