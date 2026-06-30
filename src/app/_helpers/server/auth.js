const jwt = require('jsonwebtoken'); 
const { cookies } = require('next/headers');
/*
verificador de tokens de autorizacion
*/
function verifyToken() {
    // Get cookies token
    const token = cookies().get('authorization')?.value || '';
    
    try {
        // Verify and decode token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Extract ID from decoded token
        const id = decoded.sub;
        
        return id;
    } catch (err) {
        // Handle token verification errors
        console.error('Token verification failed:', err);
        throw new Error('Invalid or expired token');
    }
}
