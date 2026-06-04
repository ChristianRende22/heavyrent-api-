export declare class StripeService {
    private stripe;
    constructor();
    createPaymentIntent(machinePrice: number): Promise<{
        clientSecret: string;
        amount: number;
    }>;
}
