const jwt = require('jsonwebtoken');

const ensureAuthenticated = (req, res ,next)=>{
    const authHeader = req.headers['authorization'];
    if(!authHeader){
        return res.status(403)
        .json({
            message: 'unauthorized , jwt token is require '
        });
    }
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;
    if(!token){
        return res.status(403)
        .json({
            message: 'unauthorized , jwt token is require '
        });
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    }catch (error){
        return res.status(403)
        .json({
            message: 'unauthorized , jwt token is wrong or expired '
        });

    }
}

module.exports = ensureAuthenticated;