import { Sequelize } from "sequelize";

const db = new Sequelize('auth_db', 'root', 'root', {
    host: 'localhost',
    port: 8889,
    dialect: 'mysql',
    dialectOptions: {
        socketPath: '/Applications/MAMP/tmp/mysql/mysql.sock' 
    }
});

export default db;

