import {Get} from '../helpers/decorator.helper';
import {SessionService} from '../services/session.service';
import {Request, Response} from 'express';

export class SessionController {

    @Get('/sessions')
    private static async getAll(req: Request, res: Response) {
        const sessions = await SessionService.getAllWithRegistrations();
        res.send(sessions);
    }
}
