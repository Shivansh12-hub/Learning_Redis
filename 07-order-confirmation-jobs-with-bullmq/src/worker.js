import { worker } from "bullmq";
import { Connection } from "./queue.js";

const worker = new Worker(
    "emails",   // queue name
    async (job) => {
        console.log("processing email job...", job.id, job.name, job.data);
        (await new Promise((resolve) => setTimeout(resolve, 1500))),
            console.log("Email job completed!", job.id, job.data, job.name);
    },
    { Connection },
);

worker.on("completed", (job) => {
    console.log("Job completed", job.id, job.name, job.data);
});


worker.on("failed", (job) => {
    console.log("Job failed", job.id, job.name, job.data, err);
});