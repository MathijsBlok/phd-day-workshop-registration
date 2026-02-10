import {NextFunction, Request, Response} from 'express';
import {HttpError} from './error.helper';


export function errorHandlingMiddleware(err: any, req: Request, res: Response, next: NextFunction) {
    if(err instanceof HttpError){
        console.error(`HttpError during request to [${req.method} ${req.url}] with message [${err.message}]`);
        return res.status(err.status).json({error: err.message});
    }
    if (err instanceof SyntaxError && (err as any).status === 400 && 'body' in err) {
        console.warn(`JSON parse error: ${req.method} ${req.url}`);
        return res.status(400).json({error: 'Invalid JSON'});
    }
    if (err && err.type === 'entity.abort' || err.message === 'request aborted' || err.message === 'aborted') {
        console.warn(`Client disconnected before request finished: ${req.method} ${req.url}`);
        return res.status(499).send('Client Closed Request');
    }
    if(err){
        console.error(`Error during request to ${req.method} ${req.url}`);
        console.error(`Error message [${err.message}]`);
        console.error(`${err.stack}`);
        return res.status(500).json({error: err.message});
    }
    next(err);
}
