const express = require("express");

const { serverConfig } = require("./config");
const apiRoutes = require("./routes");


const { AboutController, HomeController } = require("./controllers");

const app = express();

app.use('/api', apiRoutes);


app.listen(serverConfig.PORT, () => {
    console.log(`Server running on port ${serverConfig.PORT}`);
   
});
