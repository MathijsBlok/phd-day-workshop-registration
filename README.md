# PHD day workshop registration page

This is a docker-compose project for workshop registration consisting of 4 parts
* Postgres database
* Liquibase for initialization of the database
* Node.js express server
* Angular frontend for the UI
* Traefik as reverse proxy

To run this project, start with updating all values in between <> in the following files
* ./dcoker-compose.yml
* ./utils/.env

The utils have some convernience scripts for exorting data and extracting email addresses that are missing from either the database or eventbrite. 

To run this project move all code to a server with 
```bash
git clone git@github.com:MathijsBlok/phd-day-workshop-registration.git
cd phd-day-workshop-registration
docker-compose up -d --build
```

After this the sessions have to be filled in. An example of the phd-day sessions of 2026 can be found in ./session.sql

And finally a DNS A for workshopregistration.phd-day.nl with the IP of the server where it's running.# phd-day-workshop-registration
