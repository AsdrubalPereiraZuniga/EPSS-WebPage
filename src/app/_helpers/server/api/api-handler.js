import { NextResponse } from 'next/server';
import { jwtMiddleware } from "./jwt-middleware";
import { db } from "../db";
import { errorHandler } from './error-handler';

export { apiHandler };  
/* 
controlador API
permite agregar middleware global a la tuberia de solicitud de la API nextjs
y soporte para el manejo de excepciones globales.
*/

function apiHandler(handler) {
    return async (req, res) => {
        const method = req.method.toLowerCase();

        // check handler supports HTTP method
        if (!handler[method]){            
            return NextResponse(JSON.stringify({ message: `Method ${req.method} Not Allowed` }), { status: 405 });
        }

        try {
            // init db if required
            if (!db.initialized){                                                                
                await db.initialize();
            }
            // global middleware
            await jwtMiddleware(req, res);

            // route handler
            const response = await handler[method](req, res);
            return response;
        } catch (err) {
            // global error handler                        

            return errorHandler(err);
        }
    }
}