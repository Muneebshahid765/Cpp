const express = require('express')
const paymentRouter = express.Router();
const stripe = require('stripe')('sk_test_51R9MOyE8zZBhB3txQYjGXMNc2PuCfRhPmoL7wBcF4D7928wuyShisfnXQtvS8igqeo3G04gf6guoBvFmHb30CB1x00ZiPfGLZI') 
paymentRouter.post('/stripe-check', async (req, res) => {
    const { product } = req.body;  // Now matches what frontend sends
    
    try {
        const lineItems = product.map((item) => ({
            price_data: {
                currency: "pkr",
                product_data: {
                    name: item.title || item.item,
                    // image:item.image  // Use whichever property exists
                },
                unit_amount: Math.round(item.price * 100)  // Ensure integer
            },
            quantity: item.qty
        }));

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: `http://localhost:5173/success`,  // Fixed URL, typically your frontend URL
            cancel_url: `http://localhost:5173/product`,  // Send back to cart
            shipping_address_collection: {
                allowed_countries: ['PK']
            }
        });

        res.json({ id: session.id });
    } catch (err) {
        console.error('Stripe error:', err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = paymentRouter;