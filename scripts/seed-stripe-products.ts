import { getUncachableStripeClient } from '../artifacts/api-server/src/stripeClient';

async function createProducts() {
  try {
    const stripe = await getUncachableStripeClient();

    console.log('Creating ELAI subscription products in Stripe...');

    const existingPlus = await stripe.products.search({
      query: "name:'EL AI Plus' AND active:'true'"
    });

    if (existingPlus.data.length > 0) {
      console.log('EL AI Plus already exists, skipping.');
    } else {
      const plusProduct = await stripe.products.create({
        name: 'EL AI Plus',
        description: '30 messages/day, 10 tests/week, Study Books access',
        metadata: { plan: 'plus' },
      });
      console.log(`Created product: ${plusProduct.name} (${plusProduct.id})`);

      const plusPrice = await stripe.prices.create({
        product: plusProduct.id,
        unit_amount: 199,
        currency: 'eur',
        recurring: { interval: 'month' },
      });
      console.log(`Created price: EUR 1.99/month (${plusPrice.id})`);
    }

    const existingUltra = await stripe.products.search({
      query: "name:'EL AI Ultra' AND active:'true'"
    });

    if (existingUltra.data.length > 0) {
      console.log('EL AI Ultra already exists, skipping.');
    } else {
      const ultraProduct = await stripe.products.create({
        name: 'EL AI Ultra',
        description: 'Unlimited messages, unlimited tests, Study Books access',
        metadata: { plan: 'ultra' },
      });
      console.log(`Created product: ${ultraProduct.name} (${ultraProduct.id})`);

      const ultraPrice = await stripe.prices.create({
        product: ultraProduct.id,
        unit_amount: 499,
        currency: 'eur',
        recurring: { interval: 'month' },
      });
      console.log(`Created price: EUR 4.99/month (${ultraPrice.id})`);
    }

    console.log('Done! Webhooks will sync data to your database.');
  } catch (error: any) {
    console.error('Error creating products:', error.message);
    process.exit(1);
  }
}

createProducts();
