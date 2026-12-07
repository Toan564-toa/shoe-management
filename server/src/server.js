const app = require("./app");
const connectDatabase = require("./configs/connectDatabase");

const start = async () => {
    try {
        await connectDatabase();
        const port = process.env.PORT || 3000;
        app.listen(port, ()=> {
            console.log(`server dang chay tai http://localhost:${port}`);
        })
    } catch (error) {
        console.log("Khong the khoi chay server, ", error.message);
        process.exit(1);
    }
}

start();