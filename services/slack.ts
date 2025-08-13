const SLACK_INCOMING_WEBHOOK = process.env.SLACK_INCOMING_WEBHOOK;

export const sendSlackMessage = async (message: { text: string }) => {
    if (!SLACK_INCOMING_WEBHOOK) {
        throw new Error("SLACK_INCOMING_WEBHOOK not configured");
    }

    try {
        const response = await fetch(SLACK_INCOMING_WEBHOOK, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(message)
        });

        if (!response.ok) {
            throw new Error(`Slack webhook failed: ${response.status} ${response.statusText}`);
        }

        console.log("Successfully sent Slack notification");
    } catch (error) {
        console.error("Failed to send Slack notification:", error);
        throw error;
    }
};