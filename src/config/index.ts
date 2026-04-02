import "dotenv/config"

export const config = {
   server: {
      port: Number(process.env.PORT) || 5000
   },
   db: {
      uri: process.env.DATABASE_URI || "mongodb://localhost:27017/kanbanly"
   }
}
