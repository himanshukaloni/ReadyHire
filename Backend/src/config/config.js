import { configDotenv } from "dotenv";
configDotenv();
if(!process.env.MONGO_URI){
          throw("mongo_uri is not define");
}
if(!process.env.JWT_SECRET){
          throw("JWT_SECRET is not given");
}
if(!process.env.GOOGLE_API_KEY){
          throw("GOOGLE_API_KEY is not given");
}
const config = {
          MONGO_URI: process.env.MONGO_URI,
          JWT_SECRET: process.env.JWT_SECRET,
          GOOGLE_API_KEY: process.env.GOOGLE_API_KEY
}
export default config;