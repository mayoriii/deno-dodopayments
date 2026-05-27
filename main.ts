import Dodo from "dodopayments";
import { envOrThrow } from "@dudasaus/env-or-throw";
import { v7 } from "@std/uuid";

const payment = new Dodo({
  bearerToken: envOrThrow("PAYMENT_API_KEY"),
  environment: "test_mode",
});

Deno.serve(async function (req) {
  const { pathname } = new URL(req.url);

  if (pathname === "/") {
    const checkout = await payment.checkoutSessions.create({
      product_cart: [
        {
          product_id: envOrThrow("PRODUCT_ID"),
          quantity: 1,
        },
      ],
      metadata: {
        user_id: v7.generate(),
      },
    });
    return new Response(null, {
      headers: {
        location: checkout.checkout_url!,
      },
      status: 302,
    });
  } else if (pathname === "/webhook") {
    const data = await req.json();
    console.log({ data });
    return Response.json(data);
  } else {
    return new Response("Hello World");
  }
});
