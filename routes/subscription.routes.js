import { Router } from 'express';
import authorize from '../middlewares/auth.middleware.js';
import { createSubscription, getAllUserSubscriptions, getUserSubscriptions } from '../controllers/subscription.controller.js';

const SubscriptionRouter = Router();

SubscriptionRouter.post('/', authorize, getAllUserSubscriptions);

SubscriptionRouter.get('/:id', (req, res) => res.send({title: 'GET subscription by ID'}));

SubscriptionRouter.post('/', authorize, createSubscription);

SubscriptionRouter.put('/:id', (req, res) => res.send({title: 'Update subscription '}));

SubscriptionRouter.delete('/:id', (req, res) => res.send({title: 'Delete subscription '}));

SubscriptionRouter.get('/user/:id', authorize, getUserSubscriptions);

SubscriptionRouter.get('/:id/cancel', (req, res) => res.send({title: 'Cancel subscriptions'}));

SubscriptionRouter.get('/upcoming-renewal', (req, res) => res.send({title: 'Get Upcoming-renewal subscriptions'}));
export default SubscriptionRouter;