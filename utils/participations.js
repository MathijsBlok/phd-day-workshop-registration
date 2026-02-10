const fs = require(`fs`);
const {AppDataSource, RegistrationEntity, SessionEntity} = require(`./includes/database.js`);


AppDataSource.initialize()
    .then(async () => {
        const registrationRepo = AppDataSource.getRepository(RegistrationEntity);
        const sessionRepo = AppDataSource.getRepository(SessionEntity);

        const sessions = await sessionRepo.find();

        for (let session of sessions) {
            const registrations = await registrationRepo.find({
                where: {[`slot${session.timeslot}`]: session.id}
            });

            console.log(`${session.title} ${registrations.length} out of ${session.available}`)

            let file = [
                'Firstname|Lastname|Email',
                ...registrations.map(it => `${it.first_name}|${it.last_name}|${it.email}`)
            ]
            fs.writeFileSync(
                `./output/SLOT ${session.timeslot} - ${session.location} - ${session.title}.csv`,
                file.join(`\n`),
                `utf8`
            );
        }
        process.exit(0);
    });

