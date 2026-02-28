import dotenv from "dotenv";

dotenv.config();

export const config = {
  PORT: process.env.PORT || 3001,
  MONGO_URI:
    process.env.MONGO_URI ||
    "mongodb+srv://arreyettaekep_db_user:mT9nuUqwVKAzdlJb@midterm.wzac7t6.mongodb.net",
};
