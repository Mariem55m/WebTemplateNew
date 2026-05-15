import {createPool} from "mysql2/promise";
import {env} from "./env.config.js";
export const db = createPool({
    host:env.host_db,
    user:env.user_db,
    password:env.password_db,
    database:env.database_db,
    port:env.port
});