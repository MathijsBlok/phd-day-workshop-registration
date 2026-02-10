const fs = require("fs");
const path = require("path");
const {AppDataSource, RegistrationEntity} = require("./includes/database.js");


AppDataSource.initialize()
    .then(async () => {
        const registrationRepo = AppDataSource.getRepository(RegistrationEntity);

        const databaseEmails = fs
            .readFileSync(path.join(__dirname, "data/registered.txt"), "utf8")
            .split("\n")
            .map(line => line.trim().toLowerCase())
            .filter(Boolean);
        const registrations = await registrationRepo.find();
        const registeredEmails = registrations.map(it => it.email.toLowerCase());

        const notInDb = databaseEmails
            .filter(email => !new Set(registeredEmails).has(email));

        fs.writeFileSync(
            "./output/not-registered-in-db.txt",
            notInDb.join("\n"),
            "utf8"
        );

        const notInEventbrite = registeredEmails
            .filter(email => !new Set(databaseEmails).has(email));

        fs.writeFileSync(
            "./output/not-registered-in-eventbrite.txt",
            notInEventbrite.join("\n"),
            "utf8"
        );

        process.exit(0);
    });

