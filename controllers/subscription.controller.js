import Subscription from '../models/subscription.model.js';
import { workflowClient } from '../utils/workflowClient.js';

export const createSubscription = async (req, res, next) => {

    try {

        const subscription = await Subscription.create({
            ...req.body,
            user: req.user.id, // Which user trying to create the subscription
        });

        await workflowClient.trigger({

            url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
            body: {
                subscriptionId: subscription.id,
            },
            header: {
                'content-type' : 'application/json',
            },
            retries: 0,
        })

        res.status(201).json ({ success: true, data: {subscription, workflowRunId} });

    }catch (error) {
        next (error);
    }
};

export const getUserSubscriptions = async (req, res, next) => {

    try {
        // Check if the user is the same as the one in the token
        if (req.user.id !== req.params.id) {

            const error = new Error ('You are not the owner of this account.');
            error.status = 401;
            throw error;
        }

        const subscriptions = await Subscription.find( { user: req.params.id } );

        res.status(200).json ({ success: true, data: subscriptions });

    }catch (error) {
        next(error);
    }
};

export const getAllUserSubscriptions = async (req, res, next) => {

    try {

        if (!req.user.isAdmin !== isAdmin) {

            const error = new Error ('You are not authorized to view all subscriptions.');
            error.status = 401;
            throw error;
        }
        
        const subscriptions = await Subscription.find();

        res.status(200).json ({ success: true, data: subscriptions });

    }catch (error) {
        next(error);
    }
};