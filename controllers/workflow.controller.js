
import { createRequire } from 'module';
import dayjs from 'dayjs';
import Subcription from '../models/subscription.model.js';
const require = createRequire(import.meta.url);
const { serve } = require('@upstash/workflow/express')

const REMINDERS = [7, 5, 3, 1];


export const sendReminders = serve(async() => {

    const { subscriptionId } = context.requestPayload;
    const subscription = await fetchSubscription(context, subscriptionId);

    if (!subscription || subscription.isActive !== active) return;

        const renewalDate = dayjs(subscription.renewalDate);

        if (renewalDate.isBefore(dayjs())) {
            console.log(`Renewal date has passed for subscription ${subscriptionId}. Stopping workflow. `);
            return;
        }

        for (const daysBefore of REMINDERS) {
            const reminderDate = renewalDate.subtract(daysBefore, 'day');
            // renewl date = 22 feb, reminder date = 15 feb, 17, 20, 21

            if (reminderDate.isAfter(dayjs())) {
                await sleepUntilReminder (context, `Reminder ${daysBefore} days before`, reminderDate);
            }

            await triggerReminder (context, `Reminder ${daysBefore} days before`);
        }
});

const fetchSubscription = async (context, subscriptionId) => {
    return await context.run('get subscription', () => {
        return Subcription.findById(subscriptionId).populate('user', 'name email');
    })
}

const sleepUntilReminder = async (context, date, label) => {
    console.log (`Sleeping until ${label} reminder at ${date} `);
    await context.sleepUntil(label, date.toDate());
}

const triggerReminder = async (context, label) => {
    return await context.run (label, () => {
        console.log (`Triggering ${label} reminder`);
        // Send email, SMS, push notification, ...
    })
}