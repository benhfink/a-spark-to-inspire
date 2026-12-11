import { NextResponse } from 'next/server';

export async function POST() {
    return NextResponse.json({ error: 'Donations are currently unavailable.' }, { status: 503 });
}

/* import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_API as string);

export async function POST(request: NextRequest) {
    try {
        const { amount, transactionFee } = await request.json();

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: 'Donation',
                        },
                        unit_amount: amount,
                    },
                    quantity: 1,
                },
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: 'Transaction Fee',
                        },
                        unit_amount: transactionFee,
                    },
                    quantity: 1,
                }
            ],
            mode: 'payment',
            success_url: `${request.headers.get('origin')}/donate/thanks`,
            cancel_url: `${request.headers.get('origin')}/donate`,
            submit_type: 'donate',
        });

        return NextResponse.json({ url: session.url });
    } catch (err: any) {
        console.error('Stripe error:', err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
} */

