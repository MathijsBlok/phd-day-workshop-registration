import {Post} from '../helpers/decorator.helper';
import {Request, Response} from 'express';
import {RegistrationService} from '../services/registration.service';
import {SessionService} from '../services/session.service';
import {HttpError} from '../helpers/error.helper';
import * as nodemailer from 'nodemailer';
import {RegistrationEntity} from '../entities/registration.entity';
import {confirmationEmail} from '../helpers/email.helper';

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_KEY
    }
});

export class RegistrationController {

    @Post('/registrations')
    private static async save(req: Request, res: Response) {
        const registration: RegistrationEntity = req.body;
        if (!registration.email ||
            !registration.first_name ||
            !registration.last_name ||
            !registration.university ||
            !registration.slot1 ||
            !registration.slot2 ||
            !registration.slot3 ||
            !registration.slot4) {
            throw new HttpError(400, 'Not all mandatory fields are filled');
        }
        if (registration.slot1 === 36 && registration.slot2 !== 37) {
            throw new HttpError(400, 'The selected workshop in slot 1 is a combined workshop. Please select the appropriate workshop for slot 2');
        }
        if (registration.slot2 === 37 && registration.slot1 !== 36) {
            throw new HttpError(400, 'The selected workshop in slot 2 is a combined workshop. Please select the appropriate workshop for slot 1');
        }

        const [
            currentlyRegisteredSlot1,
            currentlyRegisteredSlot2,
            currentlyRegisteredSlot3,
            currentlyRegisteredSlot4,
            session1,
            session2,
            session3,
            session4,
        ] = await Promise.all([
            RegistrationService.countForSlotAndSession(1, registration.slot1),
            RegistrationService.countForSlotAndSession(2, registration.slot2),
            RegistrationService.countForSlotAndSession(3, registration.slot3),
            RegistrationService.countForSlotAndSession(4, registration.slot4),
            SessionService.findById(registration.slot1),
            SessionService.findById(registration.slot2),
            SessionService.findById(registration.slot3),
            SessionService.findById(registration.slot4)
        ]);
        if (!session1 || !session2 || !session3 || !session4) {
            throw new HttpError(400, 'Invalid session chosen');
        }
        if (session1.available - currentlyRegisteredSlot1 < 1) {
            throw new HttpError(400, `Slot 1 (${session1.title}) is already full`);
        }
        if (session2.available - currentlyRegisteredSlot2 < 1) {
            throw new HttpError(400, `Slot 2 (${session2.title}) is already full`);
        }
        if (session3.available - currentlyRegisteredSlot3 < 1) {
            throw new HttpError(400, `Slot 3 (${session3.title}) is already full`);
        }
        if (session4.available - currentlyRegisteredSlot4 < 1) {
            throw new HttpError(400, `Slot 4 (${session4.title}) is already full`);
        }

        const response = await RegistrationService.save(registration);
        res.send(response);

        await transporter.sendMail({
            to: response.email,
            subject: 'Thank you for selecting your PhD Day workshops',
            html: confirmationEmail(response, session1, session2, session3, session4),
        })
    }
}
