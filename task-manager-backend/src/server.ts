import 'dotenv/config';
import { buildApp } from './app';

const app = buildApp();

const start = async () => {
    try {
        const rawPort = process.env.PORT;

        const listenOptions: any = {};

        if (rawPort) {
            if (!isNaN(Number(rawPort))) {
                listenOptions.port = Number(rawPort);
                listenOptions.host = '0.0.0.0';
            } else {
                listenOptions.path = rawPort;
            }
        } else {
            listenOptions.port = 3000;
            listenOptions.host = '0.0.0.0';
        }

        const address = await app.listen(listenOptions);

        app.log.info(`Server started at ${address}`);
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
};

start();
