import jwt from "jsonwebtoken";
import { v4 as uuid4 } from "uuid";

const generateToken = ({
    publicClaims = {},
    registeredClaims = {},
    secretKey
}) => {
    const token = jwt.sign(
        publicClaims,
        secretKey,
        {
            expiresIn: registeredClaims.expiresIn,
            jwtid: registeredClaims.jwtid || uuid4()
        }
    );

    return token;
};

export default generateToken;
