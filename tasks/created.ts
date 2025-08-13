import { hatchet } from "../clients.js"
import { sendSlackMessage } from "../services/slack.js"

type StarCreated = {
    action: "created"
    sender: {
        login?: string | null;
        email?: string | null;
        html_url: string;
    }
    repository: {
        name: string;
        html_url: string;
    }
}

const SLACK_INCOMING_WEBHOOK = process.env.SLACK_INCOMING_WEBHOOK;

export const created = hatchet.task({
    name: "star",
    onEvents: ["created"],
    fn: async ({ sender: { login, email, html_url }, repository }: StarCreated) => {
        console.log("star:created", login, email, html_url)
        
        const message = {
            text: `⭐ *<${html_url}|${login || "Unknown"}>${email ? ` (${email})` : ""}* starred <${repository.html_url}|${repository.name}>`
        };

        await sendSlackMessage(message);
    }
})
