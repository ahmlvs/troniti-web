// /llms.txt (llmstxt.org): the site in one plain-text file for AI assistants and their crawlers — what troniti sells,
// at what price, and the day's TRON energy prices from our hourly index. Written at BUILD time from the same
// numbers as /tron-energy-price/ (pricesAtBuild) and the site's own constants (src/config.ts), so it never says
// what the pages do not. The daily rebuild (main repo: deploy/bin/run-seo.sh) refreshes the prices; the file names
// the hourly JSON for anything fresher. English only: the Russian pages are named by their path.
//
// No payment address here on purpose: Rent's page says whether to send right now and how much one payment can
// carry — an assistant quoting a bare address would skip both.
import type { APIRoute } from "astro";
import { API_URL, BUSINESS, BUY_APP_URL, NETWORK, RENT, STAKING, SUPPORT } from "../config";
import { articles, slugOf } from "../lib/learn";
import { daysCovered, headline, hourExtremes, pricesAtBuild, providerName } from "../lib/prices";

const SITE = "https://troniti.com";
const trx = (sun: number) => (sun / 1e6).toFixed(2);
const num = (n: number) => n.toLocaleString("en-US");
const utc = (iso: string) => `${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC`;

export const GET: APIRoute = async () => {
  const data = await pricesAtBuild();
  const head = data ? headline(data) : null;
  const hours = data ? hourExtremes(data.by_hour) : null;

  const unit = num(RENT.unitEnergy);
  const rent = RENT.unitPriceTrx.toFixed(2);
  const rent2 = (2 * RENT.unitPriceTrx).toFixed(2);
  const burnHolder = trx(NETWORK.usdtToHolder * NETWORK.burnSunPerEnergy);
  const burnFresh = trx(NETWORK.usdtToNew * NETWORK.burnSunPerEnergy);
  const burnBw = ((NETWORK.bandwidthPerUsdt * NETWORK.burnSunPerByte) / 1e6).toFixed(3);
  const json = `${API_URL}/energy-prices`;

  const prices = head
    ? [
        `From troniti's hourly price index, captured ${utc(data!.captured_at!)}. This file is rebuilt daily; the hourly numbers are at ${json} (JSON, public, no key). Open data under CC BY 4.0: credit troniti.com with a link to https://troniti.com/tron-energy-price/.`,
        "",
        `- ${num(data!.package_energy)} energy (one USDT transfer to a wallet that holds USDT) for 1 hour: from ${trx(head.cheapest.sun)} TRX (${providerName(head.cheapest.provider)}) to ${trx(head.dearest.sun)} TRX across ${head.count} providers, median ${trx(head.median)} TRX.`,
        ...(hours
          ? [`- Over the last ${daysCovered(data!)} days, the cheapest hours to rent were ${hours.low.label} UTC (${trx(hours.low.sun)} TRX, ${hours.low.providers.join(", ")}), the dearest ${hours.high.label} UTC (${trx(hours.high.sun)} TRX).`]
          : []),
        `- Without energy the network burns TRX: ${burnHolder} TRX for a USDT transfer, ${burnFresh} TRX to a wallet whose USDT balance is zero, plus ${burnBw} TRX for bandwidth once the wallet's free 600 a day are spent.`,
        `- troniti: ${rent} TRX per ${unit} energy for 1 hour, a fixed price (Rent and Buy).`,
      ]
    : [
        `The day's prices at every provider: ${SITE}/tron-energy-price/ (hourly JSON: ${json}, public, no key).`,
        `Without energy the network burns ${burnHolder} TRX for a USDT transfer, ${burnFresh} TRX to a wallet whose USDT balance is zero.`,
        `troniti: ${rent} TRX per ${unit} energy for 1 hour, a fixed price (Rent and Buy).`,
      ];

  const guides = (await articles("en"))
    .sort((a, b) => (a.data.section === b.data.section ? a.data.order - b.data.order : a.data.section === "send" ? -1 : 1))
    .map((p) => `- [${p.data.title}](${SITE}/learn/${slugOf(p.id)}/): ${p.data.description}`);

  const text = [
    "# troniti",
    "",
    `> troniti sells TRON energy for USDT transfers and runs extended TRON staking in the owner's own wallet. Send ${rent} TRX from a wallet and ${unit} energy, enough for one USDT transfer, lands on that same wallet for one hour, usually in about 15 seconds, with no sign-up. Or buy any amount of energy for any address at the same rate. Businesses get energy kept on their hot wallet ahead of its transfers, billed per energy used. Staking claims and restakes voting rewards daily and rents the wallet's idle energy out, through an on-chain permission that can never move the wallet's funds.`,
    "",
    `Site: ${SITE}/ in English; every page also exists in Russian at the same path under ${SITE}/ru/. Support: Telegram ${SUPPORT.telegramUrl}, ${SUPPORT.email}.`,
    "",
    "## TRON energy prices today",
    "",
    ...prices,
    "",
    "## Energy for USDT transfers",
    "",
    `- [Rent TRON Energy](${SITE}/rent-tron-energy/): send ${rent} TRX from your own wallet (never from an exchange) to the address the page shows; ${unit} energy lands on the wallet that paid, for one hour. Any amount from ${rent} TRX buys proportional energy (${rent2} TRX buys ${num(2 * RENT.unitEnergy)}, enough for a transfer to a wallet with no USDT), up to what one payment can carry right now (the page shows it live, never more than ${RENT.maxTrx} TRX). Less than ${rent} TRX is not refunded. No sign-up, no wallet connection.`,
    `- [Buy TRON Energy](${SITE}/buy-tron-energy/): a calculator for the energy your USDT transfers need, the TRX the network would burn and the saving. The order is placed in the app (${BUY_APP_URL}): any amount from ${num(65_000)} energy, for any receiver address, for one hour, at the Rent rate; you pay the exact TRX amount it quotes.`,
    `- [TRON energy price today](${SITE}/tron-energy-price/): what ${num(65_000)} energy costs for an hour at every provider, checked hourly, a week of history and the cheapest hour of the day.`,
    `- [TRON Energy for Business](${SITE}/business/): an Energy Autopilot for wallets that send USDT all day. troniti reads the wallet's free energy every block and keeps a buffer on it ahead of its transfers. Nothing to integrate, no keys, no permission. ${trx(BUSINESS.unitPriceSun)} TRX per ${num(BUSINESS.unitEnergy)} energy the transfers used; bandwidth as an add-on at ${trx(BUSINESS.bandwidthSunPerTransfer)} TRX a transfer; TRX burned while the wallet is covered is credited, up to ${BUSINESS.creditCapPct}% of the week's bill. A free wallet check: send the public address and get last week's numbers, what it burned and what it would cost with troniti.`,
    "",
    "## Staking",
    "",
    `- [TRON Staking, extended](${SITE}/tron-staking/): ~${STAKING.yieldPct}% a year on staked TRX (voting rewards ~${STAKING.votingPct}%, energy rental ~${STAKING.energyPct}%), and the management is free: no fee, no deposit. The TRX stays in the owner's wallet. troniti operates it through an active permission that allows exactly five operations (stake, vote, claim rewards, delegate and undelegate resources) and no transfers; the owner can remove it with their own key at any moment.`,
    "",
    "## Guides",
    "",
    ...guides,
    "",
    "## Optional",
    "",
    `- [Terms of Service](${SITE}/terms/)`,
    `- [Privacy Policy](${SITE}/privacy/)`,
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
