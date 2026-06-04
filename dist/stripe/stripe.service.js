"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripeService = void 0;
const common_1 = require("@nestjs/common");
const stripe_1 = require("stripe");
let StripeService = class StripeService {
    constructor() {
        this.stripe = null;
        const key = process.env.STRIPE_SECRET_KEY;
        if (key && key.startsWith('sk_')) {
            this.stripe = new stripe_1.default(key, { apiVersion: '2024-12-18.acacia' });
        }
    }
    async createPaymentIntent(machinePrice) {
        const abono = Math.round(machinePrice * 0.1 * 100) / 100;
        if (!machinePrice || machinePrice <= 0) {
            return { clientSecret: `mock_pi_${Date.now()}_no_price`, amount: 0 };
        }
        if (this.stripe) {
            const abonoEnCentavos = Math.round(machinePrice * 0.1 * 100);
            const intent = await this.stripe.paymentIntents.create({
                amount: abonoEnCentavos,
                currency: 'usd',
                payment_method_types: ['card'],
            });
            return { clientSecret: intent.client_secret, amount: abonoEnCentavos / 100 };
        }
        return { clientSecret: `mock_pi_${Date.now()}_secret`, amount: abono };
    }
};
exports.StripeService = StripeService;
exports.StripeService = StripeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], StripeService);
//# sourceMappingURL=stripe.service.js.map