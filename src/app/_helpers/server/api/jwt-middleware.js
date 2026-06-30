    
export { jwtMiddleware };
/*
 El middleware JWT utiliza el helpers/auth para verificar el token JWT
 si la solicitud es a una ruta API segura (las rutas públicas se omiten).
 Si el token no es válido, se lanza un error que causa el error-handler.js
para devolver a 401 Unauthorized respuesta.

*/
async function jwtMiddleware(req) {
    if (isPublicPath(req)) return;

    // verify token in request cookie
    //const id = auth.verifyToken();
    //req.headers.set('userId', id);
}

function isPublicPath(req) {
    // public routes that don't require authentication
    const publicPaths = [        
        'POST:/api/pClient/register',
        'GET:/api/pClient/getAll',
        'POST:/api/pClient/getOne',
        'GET:/api/pClient/getByEmail',
        'GET:/api/pClient/getByName',
        'DELETE:/api/pClient/delete',
        'GET: /api/pClient/getByPhone',

        'POST:/api/pet/register',
        'GET:/api/pet/getAll',        
        'GET:/api/pet/getByClient',
        'GET:/api/pet/getByPk',
        'DELETE:/api/pet/delete',

        'POST:/api/pService/getByNames',
        'POST:/api/pService/register',
        'DELETE:/api/pService/delete',
        'POST:/api/pService/getByPk',

        'POST:/api/quote/register',
        'PUT:/api/quote/qUpdate',
        'DELETE:/api/quote/delete',
        'GET:/api/quote/getAll',
        'GET:/api/quote/getAllByMonth',
        'GET:/api/quote/getByClientAndPet',
        'GET:/api/quote/getByClient',
        'POST:/api/quote/sendBrevo',
        'POST:/api/quote/cancelBrevo',        

        'POST:/api/servicesXquote/register',
        'DELETE:/api/servicesXquote/delete',
        'GET:/api/servicesXquote/getByQuote',
        'PUT:/api/servicesXquote/sUpdate',

        'POST:/api/pMeasure/register',
        'GET:/api/pMeasure/getByUnit',
        'GET:/api/pMeasure/getAll',
        'DELETE:/api/pMeasure/delete',
        'POST:/api/reportQuote/register',
        'GET:/api/reportQuote/getByQuote',
        'GET:/api/reportQuote/getAll',
        'DELETE:/api/reportQuote/delete',
        'POST:/api/productType/register',
        'GET:/api/productType/getByName',        
        'DELETE:/api/productType/delete',

        'POST:/api/petCategory/register',
        'GET:/api/petCategory/getByName',                

        'POST:/api/petBreed/register',     
        'GET:/api/petBreed/getByName',

        'POST:/api/product/register',
        'PUT:/api/product/pUpdate',
        'GET:/api/product/getAll',
        'GET:/api/product/getByCategory',
        'GET:/api/product/getByType',
        'GET:/api/product/getByCategoryAndType',
        'GET:/api/product/getByName',
        'POST:/api/product/shoppingCart',
        'DELETE:/api/product/delete',

        'POST:/api/pAdmin/register',
        'GET:/api/pAdmin/getAll',
        'GET:/api/pAdmin/getByName',
        'POST:/api/pAdmin/logout',
        'POST:/api/pAdmin/login',
        'PUT:/api/pAdmin/aUpdate',
        'DELETE:/api/pAdmin/delete'

    ];
    return publicPaths.includes(`${req.method}:${req.nextUrl.pathname}`);
}
