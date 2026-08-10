import app from "./app.js";
import connectDB from "./infra/db/db.js";
import env from "./shared/config/index.js";

async function bootstrap() {
    await connectDB()
    app.listen(env.port, () => {
        console.log("SERVER STARTED")
    })
}

bootstrap().catch((e) => {
    console.log("SERVER FAILED TO START", e)
    process.exit(1)
})