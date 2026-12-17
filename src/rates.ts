import { profile } from './content'

/**
 * The rate card's only source. Prices, terms and what each tier contains are
 * edited here; totals, the 50/50 split and the WhatsApp text are derived.
 */
export const terms = {
  depositPercent: 50,
  freeMaintenanceMonths: 3,
} as const

type Module = { name: string; detail: string }
type Pack = { name: string; modules: Module[] }

export type Tier = {
  name: string
  summary: string
  price: number
  /** Only the packs this tier adds; everything earlier carries over. */
  adds: Pack[]
  /** Left out when not yet set. The card then says it is agreed at scoping. */
  weeks?: number
  maintenance?: number
}

export type RateLine = {
  id: string
  title: string
  summary: string
  tiers: Tier[]
}

export const rateLines: RateLine[] = [
  {
    id: 'ecommerce',
    title: 'Online store',
    summary: 'For sellers who want a store that confirms orders, keeps customers updated and books delivery on its own.',
    tiers: [
      {
        name: 'Launch',
        summary: 'Take orders and keep customers informed.',
        price: 1_200_000,
        weeks: 2,
        maintenance: 100_000,
        adds: [
          {
            name: 'Store',
            modules: [
              { name: 'Storefront', detail: 'Catalogue, naira prices, checkout' },
              { name: 'Payments', detail: 'Paystack, Flutterwave or Monnify' },
              { name: 'Order status', detail: 'Marked paid, stock reduced, receipt sent' },
              { name: 'WhatsApp updates', detail: 'From order confirmed to delivered' },
            ],
          },
        ],
      },
      {
        name: 'Growth',
        summary: 'Recover lost sales and ship with fewer failures.',
        price: 2_500_000,
        weeks: 3,
        maintenance: 250_000,
        adds: [
          {
            name: 'Core automation',
            modules: [
              { name: 'Abandoned cart', detail: 'WhatsApp first, email second, stops once paid' },
              { name: 'Owner digest', detail: 'One morning message: sales, unpaid, stuck' },
            ],
          },
          {
            name: 'Delivery',
            modules: [
              { name: 'Delivery booking', detail: 'Courier rates, waybill, and a risk check on pay-on-delivery orders' },
              { name: 'Tracking', detail: 'Courier updates sent to the customer' },
              { name: 'Failed-delivery rescue', detail: 'Reschedules and flags repeat misses' },
            ],
          },
        ],
      },
      {
        name: 'Scale',
        summary: 'An AI assistant, stock and returns, all in one system.',
        price: 5_000_000,
        weeks: 4,
        maintenance: 500_000,
        adds: [
          {
            name: 'Assistant',
            modules: [
              { name: 'AI WhatsApp assistant', detail: 'Answers stock, price and order status' },
              { name: 'Chat-to-order', detail: 'Instagram and WhatsApp DMs become orders' },
            ],
          },
          {
            name: 'Growth tools',
            modules: [
              { name: 'Payout matching', detail: 'Each payout from your payment provider matched to the orders it covers' },
              { name: 'Inventory sync', detail: 'One stock count on every channel' },
              { name: 'Review and win-back', detail: 'Review requests, restock alerts, reminders' },
              { name: 'Returns and refunds', detail: 'Request, pickup, refund via the gateway' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'automation',
    title: 'Full business automation',
    summary: 'For businesses that want chats, calls and follow-up handled by one AI assistant that knows the business, including after hours.',
    tiers: [
      {
        name: 'Pilot',
        summary: 'One channel, working end to end.',
        price: 1_500_000,
        adds: [
          {
            name: 'WhatsApp agent',
            modules: [
              { name: 'WhatsApp agent', detail: 'Replies, qualifies and books in chat' },
              { name: 'Business knowledge', detail: 'Knows your prices, policies, rules and tone' },
              { name: 'Booking', detail: 'Calendar slots and reminders' },
              { name: 'Human handoff', detail: 'Passed to your team with the whole conversation' },
            ],
          },
        ],
      },
      {
        name: 'Core system',
        summary: 'Calls and follow-up behind one agent.',
        price: 4_000_000,
        adds: [
          {
            name: 'Voice',
            modules: [
              { name: 'Phone agent', detail: 'Answers and makes calls, following your script' },
            ],
          },
          {
            name: 'Follow-up',
            modules: [
              { name: 'Lead follow-up', detail: 'Timed WhatsApp, email and call-back sequences' },
            ],
          },
        ],
      },
      {
        name: 'Full automation',
        summary: 'Every channel, logged and reported.',
        price: 6_500_000,
        adds: [
          {
            name: 'CRM and reporting',
            modules: [
              { name: 'Customer records', detail: 'Each lead, call note and deal stage updated in your CRM' },
              { name: 'Reporting', detail: 'A weekly count of calls, leads and outcomes' },
            ],
          },
          {
            name: 'Website',
            modules: [{ name: 'Website assistant', detail: 'Chat and voice on your site, with the same knowledge' }],
          },
        ],
      },
    ],
  },
]

/** ₦1.25M, ₦600k. Two decimals at most, so a half payment is never rounded. */
export function naira(amount: number): string {
  return amount >= 1_000_000
    ? `₦${Number((amount / 1_000_000).toFixed(2))}M`
    : `₦${Number((amount / 1_000).toFixed(2))}k`
}

export function whatsappLink(message: string = profile.whatsappMessage): string {
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`
}

export function tierMessage(line: RateLine, tier: Tier): string {
  return `${profile.whatsappMessage} I'd like to talk about the ${tier.name} package (${line.title}, ${naira(tier.price)}).`
}
