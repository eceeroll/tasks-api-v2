import createApp from "./app.js";
import createTasksService from "./services/tasks.service.js";
import config from "./config.js";

const service = createTasksService();
const app = createApp(service);

app.listen(config.port, () => {
  console.log(`Server running at ${config.port}`);
});
