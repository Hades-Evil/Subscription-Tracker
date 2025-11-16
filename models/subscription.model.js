import mongoose from 'mongoose';

const SubscriptionSchema = new mongoose.Schema ({

    name : {type: String, required: [true, 'Subscription name is required'], minLength: 2, maxLength: 100, trim: true},
    price : {type: Number, required: [true, 'Subscription price is required'], min: [0, 'Price cannot be negative'], max: [100, 'Price must be 100']},
    currency : {type: String, enum: ['USD', 'EUR', 'GBP', 'INR'], default: 'USD'},
    frequency : {type: String, enum: ['monthly', 'yearly'], default: 'monthly'},
    category : {type: String, enum: ['sport', 'news', 'basic'], default: 'news'},
    paymentMethod : {type: String, required: true, enum: ['paypal', 'credit_card', 'debit_card'], default: 'credit_card'},
    status : {type: String, enum: ['active', 'expired', 'canceled'], default: 'active'},
    startDate : {type: Date, required: true, validate : {validator : (value) => value <= new Date(),
        message : 'Start date must be in the past.',
     }},

    renewalDate : {type: Date, validate : {validator: function (value) { return value > this.startDate; }, message : 'Renewal date must be after start date.'}},

    user: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true}

}, {timestamps: true});

// Auto-calculate renewalDate before saving
SubscriptionSchema.pre('save', function (next){
    if (!this.renewalDate) {
        const renewalPeriod = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        };

        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriod[this.frequency]);
    }

    // Auto-update the status if renewalDate has passed
    if (this.renewalDate < new Date()) {
        this.status = 'expired';
    }
    next();
});

const Subscription = mongoose.model('Subscription', SubscriptionSchema);

export default Subscription;
