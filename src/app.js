require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");

const routerNav = require("./routers");
const wrapper = require("./helpers/wrapper");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(morgan("dev"));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", routerNav);

app.get("/{*splat}", (req, res) => {
  return wrapper.response(res, 404, "Not Found", null);
});

app.listen(port, () => console.log(`server running on port: ${port}`));
