npm init -y
npm install express mongoose dotenv joi cors
npm install --save-dev nodemon

npm run seed
npm run dev

api 
Base URL: http://localhost:5000/api

    GET /states
        curl http://localhost:5000/api/states = Returns list of states with cities.

    GET /cities?state=Uttar%20Pradesh
        curl "http://localhost:5000/api/cities?state=Uttar%20Pradesh"

    GET /cities?trial=true or GET /trial-cities
        Returns grouped list of states with cities that are marked as trial centers.

    POST /players — Register player (individual only)