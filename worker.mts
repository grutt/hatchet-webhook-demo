import { hatchet } from "./clients"
import { created } from "./tasks/created"

const worker = await hatchet.worker("github-worker", {
    workflows: [created],
})

await worker.start()