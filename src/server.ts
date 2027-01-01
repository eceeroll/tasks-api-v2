import createApp from "./app.js";
import createTasksService from "./services/tasks.service.js";

const PORT = 3000;

const service = createTasksService();
const app = createApp(service);

app.listen(PORT, () => {
  console.log(`Server running at ${PORT}`);
})