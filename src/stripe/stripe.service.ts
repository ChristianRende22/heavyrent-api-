import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';

@Injectable()
export class StripeService {
  private stripe: Stripe | null = null;

  constructor() {
    const key = process.env.STRIPE_SECRET_KEY;
    if (key && key.startsWith('sk_')) {
      this.stripe = new Stripe(key, { apiVersion: '2024-12-18.acacia' });
    }
  }

  async createPaymentIntent(machinePrice: number): Promise<{ clientSecret: string; amount: number }> {
    const abono = Math.round(machinePrice * 0.1 * 100) / 100;

    // Sin precio, devolver mock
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

    // Mock sin clave Stripe
    return { clientSecret: `mock_pi_${Date.now()}_secret`, amount: abono };
  }
}
