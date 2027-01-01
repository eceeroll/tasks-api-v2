import "dotenv/config";

const port = Number(process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
        "Invalid PORT value. PORT must be an integer between 1 and 65535."
    );
}

const config = {
    port,
};

export default config;