import 'dotenv/config'

export const env = {
  PORT: process.env.PORT || 5000,
  DB_NAME: process.env.DB_NAME ,
  DB_PASSWORD: process.env.DB_PASSWORD,
  MONGODB_URI: process.env.MONGODB_URI,
};