"use client";

import { useState } from "react";

const PLANS = [
  {
    name: "Free",
    price: { monthly: 0, yearly: 0 },
    description: "Get started for free",
    features: ["5 projects", "Basic analytics", "Community support", "1GB storage"],
    notIncluded: ["Priority support", "Advanced features", "Custom domain", "API access"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: { monthly: 29, yearly: 290 },
    description: "For serious creators",
    features: ["Unlimited projects", "Advanced analytics", "Priority support", "10GB storage", "Custom domain", "API access"],
    notIncluded: ["Dedicated account manager", "Custom integrations"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: { monthly: 99, yearly: 990 },
    description: "For teams and businesses",
    features: ["Everything in Pro", "Unlimited storage", "Dedicated account manager", "Custom integrations", "SLA guarantee", "SSO / SAML"],
    notIncluded: [],
    cta: "Contact Sales",
    popular: false,
  },
];

const FAQ = [
  { q: "Can I change plans later?", a: "Yes, you can upgrade or downgrade at any time. Changes take effect on your next billing cycle." },
  { q: "Is there a free trial?", a: "Yes! Pro plan includes a 14-day free trial. No credit card required." },
  { q: "What payment methods do you accept?", a: "We accept all major credit cards, PayPal, and bank transfers for Enterprise plans." },
  { q: "Can I cancel anytime?", a: "Absolutely. Cancel anytime with no questions asked. You'll keep access until the end of your billing period." },
];

export default function Home() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <main className="min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, transparent pricing</h1>
          <p className="text-gray-500 text-lg mb-8">No hidden fees. Cancel anytime.</p>

          {/* Billing toggle */}
          <div className="inline-flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            <button onClick={() => setBilling("monthly")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${billing === "monthly" ? "bg-white dark:bg-gray-700 shadow" : ""}`}>
              Monthly
            </button>
            <button onClick={() => setBilling("yearly")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${billing === "yearly" ? "bg-white dark:bg-gray-700 shadow" : ""}`}>
              Yearly <span className="text-green-600 ml-1">Save 17%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-3 gap-6 mb-20">
          {PLANS.map((plan) => (
            <div key={plan.name}
              className={`bg-white dark:bg-gray-900 rounded-2xl p-8 border-2 ${
                plan.popular ? "border-blue-500 shadow-xl relative" : "border-gray-200 dark:border-gray-800"
              }`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">
                  ${billing === "monthly" ? plan.price.monthly : Math.round(plan.price.yearly / 12)}
                </span>
                <span className="text-gray-500">/mo</span>
                {billing === "yearly" && plan.price.yearly > 0 && (
                  <p className="text-xs text-gray-400 mt-1">Billed ${plan.price.yearly}/year</p>
                )}
              </div>
              <button className={`w-full py-3 rounded-xl font-semibold mb-6 transition-all ${
                plan.popular ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}>
                {plan.cta}
              </button>
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="text-green-500">✓</span> {f}
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-400">
                    <span>✕</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">FAQ</h2>
          <div className="space-y-3">
            {FAQ.map((item) => (
              <details key={item.q} className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 group">
                <summary className="font-medium cursor-pointer list-none flex justify-between">
                  {item.q}
                  <span className="group-open:rotate-180 transition-transform text-gray-400">▼</span>
                </summary>
                <p className="text-sm text-gray-500 mt-3">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
