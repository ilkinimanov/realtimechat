import server from "./socket";
import config from "./config";

const { host, port } = config;

server.listen(port, host, () => {
  console.log(`Server is listening on ${host}:${port}`);
});
