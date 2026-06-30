import { NextResponse } from 'next/server';

export { errorHandler };
/*

controlador de errores global se utiliza para detectar todos los errores de la API
Si el error es un objeto con el nombre 'JsonWebTokenError' significa que la validación 
del token JWT ha fallado

*/

function errorHandler(err) {
    if (typeof (err) === 'string') {
        // custom application error
        const is404 = err.toLowerCase().endsWith('not found');
        const statusCode = is404 ? 404 : 400;

        return NextResponse.json({ message: err }, { status: statusCode });        
    }

    if (err.name === 'UnauthorizedError') {
        // jwt authentication error        
        return NextResponse.json({ message: 'Invalid Token' }, { status: 401 });
    }

    // default to 500 server error
    console.error(err);    
    return NextResponse.json({ message: err.message }, { status: 500 });
}