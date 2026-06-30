import { db } from './db.js';

(async () => {        

    await db.initialize();
})();