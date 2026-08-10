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
    }
}


export default env