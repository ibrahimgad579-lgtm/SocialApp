/* import { getMessaging } from "firebase-admin/messaging";
import { readFileSync } from "node:fs";
import { join } from "node:path";

class NotificationService {
    private client: App;

    constructor() {
     /*    this.client = initializeApp({
            credential: cert(
                JSON.parse(
                    readFileSync(
                        join(
                            __dirname,
                            ""
                        )
                    )
                )
            )
        }); 
    }

    async sendNotification({
        token,
        data
    }: {
        token: string;
        data: { title: string; body: string }
    }) {
        return await getMessaging(this.client).send({
            token,
            data
        });
    }
}

export default new NotificationService(); */