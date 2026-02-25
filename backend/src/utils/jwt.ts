import jwt from 'jsonwebtoken'

type TUserPayload = {
    id: string
}

export const generateJWT = (payload: TUserPayload) => {
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: '180d'
    })
    return token
}