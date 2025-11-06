var jwt = require('jsonwebtoken')

JWT_SECRET = "IamHappy"

const fetchuser = (req, res, next)=>{

    const token = req.header('auth-token')
    if(!token){
        res.status(401).send({error: "Please Authenticate a valid Token"})
    }

    const data = jwt.verify(token, JWT_SECRET)
    req.user = data.user
    next()
}

module.exports = fetchuser