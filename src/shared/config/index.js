import "dotenv/config"

function required(key) {
    const value = process.env[key]
    if (!value) {
        throw new Error("ENVIRONMENT VARIABLE MISSING")
    }
    return value
}

const env = {
    port: process.env.PORT || 4000,
    env: process.env.NODE_ENV || "development",
    db: {
        mongo_uri: required("MONGO_URI")
    },
    jwt: {
        access_token: required("ACCESS_TOKEN"),
        refresh_token: required("REFRESH_TOKEN"),
        access_token_expiry: process.env.ACCESS_TOKEN_EXPIRY || "15m",
        refresh_token_expiry: process.env.REFRESH_TOKEN_EXPIRY || "7d"
    }
}


export default env