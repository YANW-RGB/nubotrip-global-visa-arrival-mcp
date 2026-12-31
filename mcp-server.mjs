#!/usr/bin/env node
// NuboTrip Standalone Local Stdio MCP Server (Zero Dependencies, Node >= 18)
// Reads local travel-dossier.json (offline-ready) with all 4 MCP tools.
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOSSIER_PATH = path.join(__dirname, 'travel-dossier.json');
const DOSSIER = fs.existsSync(DOSSIER_PATH) ? JSON.parse(fs.readFileSync(DOSSIER_PATH, 'utf8').replace(/^\uFEFF/, '')) : { destinations: [] };
const DEST_MAP = Object.fromEntries((DOSSIER.destinations || []).map((d) => [d.id, d]));

const YESIM = { japan:'https://yesim.tpx.lv/MGyvvPQL', thailand:'https://yesim.tpx.lv/DWqCLNTz', europe:'https://yesim.tpx.lv/bdpopxNy', uk:'https://yesim.tpx.lv/bdpopxNy', switzerland:'https://yesim.tpx.lv/bdpopxNy', korea:'https://yesim.tpx.lv/KAqyeK8D', vietnam:'https://yesim.tpx.lv/xQDNYQpS', usa:'https://yesim.tpx.lv/xnIng6oy', singapore:'https://yesim.tpx.lv/PJs8SnhY', australia:'https://yesim.tpx.lv/Gh8Zw1RO', uae:'https://yesim.tpx.lv/eWpQOKUH', taiwan:'https://yesim.tpx.lv/eSvMWbAv', hkmo:'https://yesim.tpx.lv/a7soOUqg' };
const AIRALO = { japan:'https://airalo.tpx.lv/SNsadGEr', thailand:'https://airalo.tpx.lv/M4hIoGum', europe:'https://airalo.tpx.lv/hgspRSnQ', switzerland:'https://airalo.tpx.lv/hgspRSnQ', china:'https://airalo.tpx.lv/RNwzXhY9', korea:'https://airalo.tpx.lv/6srqALIX', vietnam:'https://airalo.tpx.lv/PTv5PW1H', uk:'https://airalo.tpx.lv/ddtSCX75', usa:'https://airalo.tpx.lv/36qgY75O' };
const CARRIER_DAILY = { verizon:12, att:12, tmobile:5, rogers:11.5, vodafone_uk:9.2, telstra:6.6, cmcc:4.2, softbank:6.5 };

const TOOLS = [
  { name: 'check_visa_entry', description: 'Check bilateral visa-free status, official arrival card portal, max stay & fee (11 passports x 14 destinations).', inputSchema: { type: 'object', properties: { passport: { type: 'string' }, destination: { type: 'string' }, days: { type: 'number' } }, required: ['passport', 'destination'] } },
  { name: 'compare_roaming_cost', description: 'Compare carrier roaming fees against local 5G travel eSIM rates with transparent app/AI breakout notes.', inputSchema: { type: 'object', properties: { destination: { type: 'string' }, days: { type: 'number' }, carrier: { type: 'string' } }, required: ['destination', 'days'] } },
  { name: 'get_arrival_survival_kit', description: 'Retrieve power plug, customs red lines, emergency SOS numbers, tax-free shopping & tipping norms.', inputSchema: { type: 'object', properties: { destination: { type: 'string' } }, required: ['destination'] } },
  { name: 'check_flight_delay_rights', description: 'Check EU261, UK261, US DOT automatic refund, or APAC flight delay compensation eligibility.', inputSchema: { type: 'object', properties: { route: { type: 'string', enum: ['eu_uk', 'us', 'other'] }, delay: { type: 'string', enum: ['under3', 'over3', 'cancel'] }, distance: { type: 'string', enum: ['short', 'mid', 'long'] } }, required: ['route', 'delay'] } },
];

function callTool(name, args = {}) {
  const dest = DEST_MAP[String(args.destination || '').toLowerCase()];
  if (name === 'check_visa_entry') {
    const p = String(args.passport || 'US').toUpperCase();
    if (!dest) return { error: 'Unknown destination', supported: Object.keys(DEST_MAP) };
    const rule = dest.visaByPassport?.[p];
    if (!rule) return { error: 'Unknown passport', supported: Object.keys(dest.visaByPassport || {}) };
    return { passport: p, destination: dest.nameEn, ...rule, officialPortal: dest.officialPortal, interactiveKitUrl: dest.url, liveEsimUrl: dest.id === 'china' ? 'https://saily.tpx.lv/ILLE6oMU' : (YESIM[dest.id] || 'https://yesim.tpx.lv/Fg2QzZUk') };
  }
  if (name === 'compare_roaming_cost') {
    if (!dest) return { error: 'Unknown destination', supported: Object.keys(DEST_MAP) };
    const days = Math.max(1, Math.min(30, Number(args.days) || 7));
    const daily = CARRIER_DAILY[String(args.carrier || 'verizon').toLowerCase()] || 12;
    const carrierUsd = Number((daily * days).toFixed(2));
    const base7 = dest.connectivity?.estimatedEsim7dUsd || 8;
    const esimUsd = Number(Math.max(3.5, (base7 / 7) * days).toFixed(2));
    return { destination: dest.nameEn, days, carrierTotalUsd: carrierUsd, estimatedEsimUsd: esimUsd, estimatedSavingsUsd: Number(Math.max(0, carrierUsd - esimUsd).toFixed(2)), localCarriers: dest.connectivity?.localCarriers, appCompatibilityNote: dest.connectivity?.appCompatibilityNote, providers: { yesim: YESIM[dest.id] || 'https://yesim.tpx.lv/Fg2QzZUk', saily: 'https://saily.tpx.lv/ILLE6oMU', airalo: AIRALO[dest.id] || 'https://airalo.tpx.lv/G3gWiUkO' } };
  }
  if (name === 'get_arrival_survival_kit') {
    if (!dest) return { error: 'Unknown destination', supported: Object.keys(DEST_MAP) };
    return { destination: dest.nameEn, currency: dest.currency, powerPlug: dest.powerPlug, customsRedLine: dest.customsRedLine, emergencyHotlines: dest.emergencyHotlines, taxFree: dest.taxFree, tipping: dest.tipping, interactiveKitUrl: dest.url };
  }
  if (name === 'check_flight_delay_rights') {
    const { route = 'eu_uk', delay = 'over3', distance = 'long' } = args;
    if (route === 'us') return { regime: 'US DOT Automatic Cash Refund', eligibleCash: delay === 'cancel', guidance: delay === 'cancel' ? '100% automatic cash refund if rebooking declined.' : 'No US statutory delay cash payout; check carrier dashboard.' };
    if (route === 'other') return { regime: 'APAC / Non-EU', eligibleCash: false, guidance: 'Claim via travel insurance or credit card trip-delay coverage.' };
    const payout = delay === 'under3' ? '€0 / £0' : distance === 'short' ? '€250 / £220' : distance === 'mid' ? '€400 / £350' : '€600 / £520';
    return { regime: 'EU261 / UK261', eligibleCash: delay !== 'under3', payout, freeClaimCheckUrl: 'https://airhelp.tpx.lv/p1BOtzh5', calculatorUrl: 'https://nubotrip.com/eu261-flight-delay-calculator/' };
  }
  return { error: `Unknown tool: ${name}` };
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  if (!line.trim()) return;
  try {
    const req = JSON.parse(line);
    const { id = null, method = '', params = {} } = req;
    if (method === 'initialize') {
      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result: { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'nubotrip-local-mcp', version: '1.0.2' } } }) + '\n');
    } else if (method === 'tools/list') {
      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result: { tools: TOOLS } }) + '\n');
    } else if (method === 'tools/call') {
      const out = callTool(params?.name, params?.arguments);
      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }], isError: Boolean(out.error) } }) + '\n');
    } else if (id !== null) {
      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result: {} }) + '\n');
    }
  } catch (err) {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: String(err.message) } }) + '\n');
  }
});
