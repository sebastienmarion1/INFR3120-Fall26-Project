# Campus Food Guide — INFR3120 Final Release

The goal of the Campus Food Guide is to help Ontario Tech students find and recommend places to eat on or near campus. The final release uses an Angular frontend, an Express backend, and MongoDB Atlas.

Frontend: https://campus-food-guide-frontend.onrender.com/

Backend: https://campus-food-guide-backend.onrender.com/

Repository: https://github.com/sebastienmarion1/INFR3120-Fall26-Project

## Features

Homepage with logo
Account registration, login and logout
Form to add food spot
Food spot editing and deletion for logged in users
Delete confirmation before removing a food spot
Table showing the name, location, food type, price range, and rating
Foot spots stored in MongoDB Atlas
Frontend and backend deployed on Render

## Team Contributions

Sebastien Marion: Created the homepage and logo, connected the homepage link to the add form, and configured Render deployment.
Roger Torriero: Created the food spot database, add form, and Express routes for creating food spots.
Zuriel Tolibas: Created the homepage listing table and connected the listing to MongoDB.

# For the final release

Sebastien Marion: Set up the Angular frontend, homepage, shared navigation and footer, logo, and initial styling. Configured the frontend and backend Render deployments and updated the authentication API address.
Roger Torriero: Made account registration with hashed passwords, JWT login and authentication middleware, Angular Login/Register pages, and login/logout navigation.
Zuriel Tolibas: Added the food spot JSON API, Angular listing and add/edit forms, delete functionality, protected update/delete routes, and CORS configuration.

## Running Locally

Cloned the repository
Run npm install
Create a .env file in the project root containing:

MongoDB URI, JWT Secret

Allowed any IP address in MongoDB Atlas.
5. Run npm start to start Express on http://localhost:3000.
6. Open another terminal, run cd client, then npm install.
7. Run npm start to start Angular on http://localhost:4200.

Excluded the .env file because it has the credentials

## References

We used the Express Generator method demonstrated in class to create the project with EJS views.
We referenced the MEAN Stack Development lecture for Express routes, rendering EJS views, and serving files from the public folder.
We referenced the MongoDB slides and the CRUD Part-1 class example for connecting to MongoDB with Mongoose and defining a model.
We referenced the lecture INFR3120U - Monday Lecture - 2026/11/16 16:58 EST - Recording and its code examples for displaying database records in an EJS table and using GET and POST routes to display a form and save submitted data.
Our team logo was created by Sebastien in PowerPoint.

For the Angular frontend, I followed the recorded lecture for week 12, Introduction to Angular. I used its examples for creating the client application, generating components, sharing navigation and footer components, and configuring page routes.

We also consulted the class project repository:
https://github.com/Munieb09/INFR3120ClassProject
I wrote the CSS for the Angular frontend. Our original team logo was created in PowerPoint for Part 1 and reused in the final release.