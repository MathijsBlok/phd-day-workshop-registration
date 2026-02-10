import {AppDataSource} from './data-source';
import * as express from 'express';
import * as bodyParser from 'body-parser';
import * as cors from 'cors';
import {controllers} from './helpers/controller.helper';
import {errorHandlingMiddleware} from './helpers/middleware.helper';

AppDataSource.initialize()
    .then(async () => {
        const app = express();

        app.use(cors({origin: '*', exposedHeaders: ['Content-Disposition'],}));
        app.use(bodyParser.json());

        app.use(controllers);
        app.use(errorHandlingMiddleware);

        app.listen(3000, () => {
            console.log(`Now listening on port ${3000}`);
        });
    })
    .catch(error => console.error(`${error.message}\n${error.stack}`));
