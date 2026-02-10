import * as c from '../controllers'
import {Request, Response, Router} from 'express';

export const controllers = (() => {
    const router = Router();

    Object.values(c)
        .map(controller => [controller, Object.getOwnPropertyNames(controller)])
        .reduce((state, [controller, keys]: any[]) => [...state, ...keys.map((key: any) => controller[key])], [])
        .filter(handler => typeof handler === 'function')
        .filter(handler => Reflect.getMetadata('route:type', handler))
        .map(handler => {
            const type = Reflect.getMetadata('route:type', handler);
            const path = Reflect.getMetadata('route:path', handler);
            const method = Reflect.getMetadata('route:method', handler);
            return {type, path, method, handler}
        })
        .forEach(({handler, path, method, type}) => {
            if (type === 'json' && path) {
                if (!method) {
                    throw new Error('Method not set');
                }
                router[method](path, handler);
            }
        });
    router.get('/', (req: Request, res: Response) => {
        res.status(200).send();
    });
    router.get('/health', (req: Request, res: Response) => {
        res.send({healthy: true});
    });

    return router;
})();
