import * as dotenv from "dotenv";
import {AppDataSource, RegistrationEntity, SessionEntity} from './includes/database.js';
import {programEmail} from './includes/email.js';
import nodemailer from "nodemailer";

dotenv.config();

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_KEY
    }
});

AppDataSource.initialize()
    .then(async () => {

        const registrationRepo = AppDataSource.getRepository(RegistrationEntity);
        const sessionRepo = AppDataSource.getRepository(SessionEntity);

        const registrations = await registrationRepo.find({
            where: {confirmation_sent: false}
        });
        for (const it of registrations) {
            try {
                const session1 = await sessionRepo.findOneBy({id: it.slot1});
                const session2 = await sessionRepo.findOneBy({id: it.slot2});
                const session3 = await sessionRepo.findOneBy({id: it.slot3});
                const session4 = await sessionRepo.findOneBy({id: it.slot4});
                await transporter.sendMail({
                    to: it.email,
                    subject: 'Important information about PhD Day 2026',
                    html: programEmail(it, session1, session2, session3, session4),
                })
                console.log(`Email sent to ${it.email}`);
                await registrationRepo.update(it.id, {confirmation_sent: true})
                await sleep(1000);
            } catch (e) {
                console.error(`Error for [${it.email}]`);
                console.error(`Error message [${e.message}]`);
                console.error(`${e.stack}`);
                process.exit(1);
            }
        }
        process.exit(0);
    })
    .catch(error => console.error(`${error.message}\n${error.stack}`));
