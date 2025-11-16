import { Clinet as WorkflowClient } from '@upstash/workflows';
import { QSTASH_TOKEN, QSTASH_URL } from './env.js';


export const workflowClient = new WorkflowClient ({

    baseUrl: QSTASH_URL,
    token: QSTASH_TOKEN,
});