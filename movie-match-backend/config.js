export const config = {
    tmdbKey: proccess.env.TMDB_API_ACCESS_TOKEN,
    frontendOrigin: process.env.FRONTEND_ORIGIN ?? "http://localhost:5000",
    port: process.env.PORT ?? 8000,
};

if (!config.tmdbKey) {
    throw new Error("TMDB_API KEY is missing.")
}