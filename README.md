# NuboTrip — Global Visa, Digital Arrival Cards & Travel Survival MCP Server (2027)

[![Live App](https://img.shields.io/badge/Web_App-nubotrip.com-141518)](https://nubotrip.com/)
[![MCP Endpoint](https://img.shields.io/badge/MCP-JSON--RPC_2.0-156D45)](https://nubotrip.com/mcp)
[![Dataset](https://img.shields.io/badge/Dataset-CC--BY--4.0-blue)](https://huggingface.co/datasets/zweier/global-visa-arrival-cards-travel-utilities-2026)
[![Official MCP Registry](https://img.shields.io/badge/MCP_Registry-io.github.YANW--RGB%2Fnubotrip-0969DA)](https://registry.modelcontextprotocol.io/v0.1/servers?search=nubotrip)
[![Listed on Awesome WebMCP Sites](https://img.shields.io/badge/Listed_on-Awesome_WebMCP_Sites-0b6e4f)](https://github.com/LF3551/awesome-webmcp-sites)

[![Glama MCP Server](https://glama.ai/mcp/servers/YANW-RGB/nubotrip-global-visa-arrival-mcp/badges/score.svg)](https://glama.ai/mcp/servers/YANW-RGB/nubotrip-global-visa-arrival-mcp)

![NuboTrip 2027 Border-Ready Travel Utility](https://nubotrip.com/og-card.jpg)

> **中文简介**：免费免登录、支持飞行模式离线使用的出境通关与漫游避坑工具箱（[在线体验](https://nubotrip.com/) · [独立手机版 PWA](https://nubotrip.com/app-preview/app/)），提供 **11 本护照 × 14 国官方 0 元入境码**、**8 种矢量电源插头示意图**、**国际漫游 vs 本地 5G eSIM 省钱测算**、**离线全屏双语打车/忌口卡**及 **EU261（€250–€600）/ UK261 / US DOT 航班延误赔付核对**，并开放免 Key 远程 MCP（`https://nubotrip.com/mcp`）与结构化 JSON 数据集。

Free, zero-auth, read-only **Model Context Protocol (MCP)** server and structured travel intelligence dataset by **[NuboTrip](https://nubotrip.com/)** (operated by NUBO CLOUD TECHNOLOGY LIMITED, sister platform to **[NuboSIM](https://nubosim.com/)**).

## Connect via Remote MCP (Zero API Key)
Endpoint: `https://nubotrip.com/mcp` (Backwards-compatible alias: `https://nubotrip.com/api/mcp` · Discovery manifest: `https://nubotrip.com/.well-known/mcp.json`)

```json
{
  "mcpServers": {
    "nubotrip": {
      "url": "https://nubotrip.com/mcp"
    }
  }
}
```

### Quick `curl` Example
```bash
curl -X POST https://nubotrip.com/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "check_visa_entry",
      "arguments": { "passport": "US", "destination": "japan", "days": 7 }
    }
  }'
```

## Run Locally (Zero Dependencies, Offline Stdio MCP)
Run offline on **Node.js >= 18** with zero npm dependencies directly against local `travel-dossier.json` — alongside the zero-auth Remote HTTP MCP option (`https://nubotrip.com/mcp`) and **256** canonical English & `zh-CN` travel guides (`https://nubotrip.com/sitemap.xml`, `0` truncated titles) across `14` core destination kits + global entry & airline claim hubs:

```bash
git clone https://github.com/YANW-RGB/nubotrip-global-visa-arrival-mcp.git && cd nubotrip-global-visa-arrival-mcp && node mcp-server.mjs
```

```json
{
  "mcpServers": {
    "nubotrip-local": {
      "command": "node",
      "args": ["/path/to/nubotrip-global-visa-arrival-mcp/mcp-server.mjs"]
    }
  }
}
```

## Available Read-Only MCP Tools
| Tool | Description |
|---|---|
| `check_visa_entry` | Bilateral visa status, official government arrival card portal, max stay, lead time & overstay check across 11 passports × 14 destinations |
| `compare_roaming_cost` | Compares Verizon, AT&T, T-Mobile, Rogers, Vodafone UK, Telstra, China Mobile & SoftBank roaming passes vs local 5G eSIM benchmarks on NuboSIM |
| `get_arrival_survival_kit` | Power plug & voltage, customs red lines, emergency SOS numbers, tax-free shopping thresholds, tipping etiquette & local taxi phrases |
| `check_flight_delay_rights` | Statutory cash compensation eligibility under EU261, UK261, US DOT automatic cash refund rules & APAC travel insurance guidance |

### In-Browser WebMCP Tools (`nubotrip.com`)
[`https://nubotrip.com/`](https://nubotrip.com/) also exposes **5 live WebMCP browser tools** (listed on [Awesome WebMCP Sites](https://github.com/LF3551/awesome-webmcp-sites)): 4 imperative tools via `document.modelContext.registerTool()` (`check_visa_and_arrival_card`, `compare_roaming_vs_esim`, `check_flight_delay_compensation`, `convert_travel_currency`) plus 1 declarative `toolname="configure_travel_kit"` form.  **16 Live Travel Partners**: Yesim, Saily, Airalo, GigSky, Klook, KKday, Tiqets, Go City, Welcome Pickups, EconomyBookings, Radical Storage, SafetyWing, AirHelp, Compensair, Aviasales, and Kiwi.com.

## Interactive Destination Travel Kits (Offline-Ready PWA)
- [Japan](https://nubotrip.com/japan/) · [China Mainland](https://nubotrip.com/china/) · [Europe (31 Countries)](https://nubotrip.com/europe/) · [Thailand](https://nubotrip.com/thailand/) · [South Korea](https://nubotrip.com/korea/)
- [United States](https://nubotrip.com/usa/) · [United Kingdom](https://nubotrip.com/uk/) · [Singapore](https://nubotrip.com/singapore/) · [Hong Kong & Macau](https://nubotrip.com/hkmo/) · [Taiwan](https://nubotrip.com/taiwan/)
- [Australia](https://nubotrip.com/australia/) · [UAE (Dubai)](https://nubotrip.com/uae/) · [Switzerland](https://nubotrip.com/switzerland/) · [Vietnam](https://nubotrip.com/vietnam/)

## Machine-Readable Endpoints
- Live Travel Dossier JSON: https://nubotrip.com/api/public/travel-dossier.json
- Complete Markdown Dossier (`llms-full.txt`): https://nubotrip.com/llms-full.txt
- LLM Summary (`llms.txt`): https://nubotrip.com/llms.txt
- Hugging Face Open Dataset: https://huggingface.co/datasets/zweier/global-visa-arrival-cards-travel-utilities-2026
- Sister 5G eSIM Platform: https://nubosim.com/


## January 2027 Update (256 Canonical Travel Guides & 2027 Official Portals)
- **256 Canonical English & `zh-CN` Travel Guides**: Live in [`sitemap.xml`](https://nubotrip.com/sitemap.xml) with `0` truncated titles across bilateral entry, eSIM vs carrier roaming, airport transfers, and airline compensation.
- **2027 Official Arrival Cards & Scam-Free e-Visa Portals**: Direct official zero-markup links for **Thailand TDAC**, **Visit Japan Web**, **South Korea e-Arrival Card** (`e-arrivalcard.go.kr`), **Malaysia MDAC**, **Bali All Indonesia Card**, **Philippines eTravel**, **Cambodia CeA**, **India e-Visa**, **Sri Lanka ETA**, **Egypt e-Visa**, **Kenya eTA**, **New Zealand NZeTA / NZTD**, **Canada eTA**, **UK ETA (£16)**, and **EU EES / ETIAS**.
- **Live Zero-Auth API & Remote MCP**: Open CC-BY-4.0 JSON API at `https://nubotrip.com/api/public/travel-dossier.json` & Streamable HTTP MCP Server at `https://nubotrip.com/api/mcp` (primary alias `https://nubotrip.com/mcp`).
- **Standalone Offline Mobile PWA**: Airplane-mode ready Travel Pass, bilingual Taxi/Allergy Card, FX & DCC trap checker at [`https://nubotrip.com/app-preview/app/`](https://nubotrip.com/app-preview/app/).

## 2026 High-Intent Entry & Flight Compensation Guides
- [Thailand TDAC 2026 Free Official Portal Guide](https://nubotrip.com/thailand-tdac/)
- [Visit Japan Web 2026 Customs & Immigration QR Guide](https://nubotrip.com/visit-japan-web/)
- [China 240-Hour Visa-Free Transit (2026 Eligible Countries & Ports)](https://nubotrip.com/china-240-hour-visa-free/)
- [EU261 & UK261 Flight Delay Compensation Calculator (€250–€600)](https://nubotrip.com/eu261-flight-delay-calculator/)
- [South Korea e-Arrival Card & K-ETA 2026 Guide](https://nubotrip.com/korea-arrival-card/)
- [Schengen 90/180 Rule & ETIAS 2026 Timeline](https://nubotrip.com/schengen-etias-2026/)
- [Offline Airplane-Mode Travel Utility PWA (Pass, Taxi Card, FX)](https://nubotrip.com/app-preview/app/)
- [Machine-Readable Full Dossier (llms-full.txt)](https://nubotrip.com/llms-full.txt)
- Live MCP Endpoint: https://nubotrip.com/mcp

### 2026 Destination eSIM, Insurance & Visa Portal Guides
- [Japan 5G eSIM vs Roaming Calculator](https://nubotrip.com/japan-esim-vs-roaming/)
- [China 5G eSIM Without VPN (Google/WhatsApp/Gmail)](https://nubotrip.com/china-esim-no-vpn/)
- [Schengen Visa €30,000 Travel Insurance Requirements](https://nubotrip.com/schengen-travel-insurance-requirements/)
- [Singapore SG Arrival Card (SGAC) 2026 Free Portal](https://nubotrip.com/singapore-sg-arrival-card/)
- [Vietnam Official E-Visa 2026 Portal ($25)](https://nubotrip.com/vietnam-evisa-2026/)
- [Taiwan Online Arrival Card (TWAC) 2026 Guide](https://nubotrip.com/taiwan-arrival-card/)
### 2026 UK261, eSIM Cost & Official ETA/ESTA Guides
- [UK261 Flight Delay Compensation Calculator (£220–£520, 6-Year Retroactive)](https://nubotrip.com/uk261-flight-delay-compensation/)
- [Thailand 5G eSIM vs Roaming Cost Calculator (~$4/7d)](https://nubotrip.com/thailand-esim-vs-roaming/)
- [Europe 31-Country 5G eSIM vs Roaming Calculator (Incl. Switzerland & UK)](https://nubotrip.com/europe-esim-vs-roaming/)
- [UK ETA 2026 Official £16 App Guide](https://nubotrip.com/uk-eta-2026/)
- [US ESTA 2026 Official $21 CBP Portal & USA Medical Cover](https://nubotrip.com/us-esta-2026/)
- [Australia ETA (Subclass 601) 2026 Official A$20 App & Biosecurity Guide](https://nubotrip.com/australia-eta-2026/)


### 2026 Airline Delay Claims, Airport Transfers & Regional Travel Kits
- [Lufthansa, Ryanair & BA Flight Delay Claim (€250–€600)](https://nubotrip.com/lufthansa-ryanair-ba-delay-claim/)
- [Switzerland 5G eSIM & EU Roaming Trap Guide](https://nubotrip.com/switzerland-esim-roaming/)
- [Tokyo Narita & Haneda Airport Transfer Guide (N'EX / Skyliner)](https://nubotrip.com/japan-airport-transfer-guide/)
- [South Korea 5G eSIM vs Roaming Calculator](https://nubotrip.com/korea-esim-vs-roaming/)
- [Hong Kong & Macau 2026 Travel Kit & 5G eSIM](https://nubotrip.com/hong-kong-macau-travel-kit/)
- [Dubai & UAE 2026 Entry Rules, DXB Transfers & 5G eSIM](https://nubotrip.com/dubai-uae-travel-kit/)


### 2026 Airline Delay Claims, USA/UK eSIM & Airport Transfer Guides
- [Air France & KLM Flight Delay Compensation (€250–€600)](https://nubotrip.com/air-france-klm-delay-compensation/)
- [easyJet, Vueling & Wizz Air Delay Claim (€250–€600)](https://nubotrip.com/easyjet-vueling-wizz-delay-claim/)
- [USA 5G eSIM vs Roaming Cost Calculator](https://nubotrip.com/usa-esim-vs-roaming/)
- [UK 5G eSIM vs Roaming Calculator (London & Europe)](https://nubotrip.com/uk-esim-vs-roaming/)
- [Tokyo Luggage Storage & Airport Transfers (Shinjuku/NRT)](https://nubotrip.com/tokyo-luggage-storage-transfers/)
- [Bangkok BKK Airport Transfer, Luggage & 5G eSIM Guide](https://nubotrip.com/bangkok-airport-transfer-sim/)

## 2026 Digital Nomad Insurance, Connecting Flight & Hub Transfer Guides
- [Best Digital Nomad Travel Medical Insurance 2026 (180+ Countries)](https://nubotrip.com/digital-nomad-travel-insurance-2026/)
- [Missed Connecting Flight Compensation EU261 & UK261 (€600)](https://nubotrip.com/missed-connecting-flight-eu261/)
- [Paris CDG Airport Transfers & Luggage Storage Guide](https://nubotrip.com/paris-luggage-storage-cdg-transfers/)
- [London Heathrow Transfers & Luggage Storage Guide](https://nubotrip.com/london-luggage-storage-heathrow-transfers/)
- [Singapore 5G eSIM vs Roaming Calculator](https://nubotrip.com/singapore-esim-vs-roaming/)
- [Vietnam 5G eSIM vs Roaming Calculator](https://nubotrip.com/vietnam-esim-vs-roaming/)

### 2026 Payment Apps, Schengen 90/180 & Travel Survival Guides
- [China Alipay & WeChat Pay Foreign Card Setup + No-VPN eSIM](https://nubotrip.com/china-alipay-wechat-foreign-card/)
- [Japan Suica Apple Wallet 2026 Setup & Shinkansen Guide](https://nubotrip.com/japan-suica-apple-wallet-guide/)
- [Schengen 90/180-Day Rule & EES Biometrics Guide](https://nubotrip.com/schengen-90-180-day-calculator/)
- [Avoid Airport Taxi Scams Worldwide (Bangkok, Tokyo, Paris, London)](https://nubotrip.com/airport-taxi-scams-bangkok-tokyo-paris/)
- [Europe Train Station Luggage Storage Guide](https://nubotrip.com/carry-on-luggage-storage-europe/)
- [Find Cheap International Flights 2026 + EU261 Protection](https://nubotrip.com/cheap-international-flights-2026-guide/)
### 2026 Airline Delay Claims, Airport Transfers & eSIM Guides
- [Ryanair Delay, Cancellation & Baggage Claim 2026](https://nubotrip.com/ryanair-baggage-delay-compensation/)
- [British Airways Cancelled Flight Refund & £520 Claim 2026](https://nubotrip.com/british-airways-cancelled-flight-refund/)
- [Air France & KLM Flight Delay Claim 2026](https://nubotrip.com/air-france-klm-flight-delay-claim/)
- [US DOT Cancelled Flight Automatic Refund Rule 2026](https://nubotrip.com/us-dot-cancelled-flight-refund/)
- [Kyoto & Osaka (KIX) Transfers, Luggage Storage & eSIM 2026](https://nubotrip.com/kyoto-osaka-luggage-storage-transfers/)
- [Seoul Incheon (ICN) AREX Train, Transfer & 5G eSIM 2026](https://nubotrip.com/seoul-incheon-airport-transfer-sim/)
- [Rome Fiumicino (FCO) Transfer, Luggage Storage & eSIM 2026](https://nubotrip.com/rome-fco-airport-transfer-luggage/)
- [Taiwan 5G eSIM vs Roaming 2026](https://nubotrip.com/taiwan-esim-vs-roaming/)
- [Australia 5G eSIM vs Roaming 2026](https://nubotrip.com/australia-esim-vs-roaming/)
- [Hong Kong & Macau 5G eSIM vs Roaming 2026](https://nubotrip.com/hong-kong-esim-vs-roaming/)
- [Dubai & UAE 5G eSIM 2026: WhatsApp Calls & Transfers](https://nubotrip.com/dubai-esim-whatsapp-calling-guide/)
- [Schengen Visa Insurance Letter (€30,000) Instant PDF 2026](https://nubotrip.com/schengen-visa-insurance-letter-2026/)

### 2026 European & APAC Airport Transfer, Luggage & Airline Compensation Guides
- [Barcelona (BCN) Airport Transfer, Luggage & Spain eSIM 2026](https://nubotrip.com/barcelona-bcn-airport-transfer-luggage/)
- [Amsterdam Schiphol (AMS) Transfer, Luggage & eSIM 2026](https://nubotrip.com/amsterdam-schiphol-transfer-luggage-esim/)
- [Madrid Barajas (MAD) €33 Taxi, Luggage & Spain eSIM 2026](https://nubotrip.com/madrid-barajas-airport-transfer-luggage/)
- [Milan Malpensa (MXP) Transfer, Luggage & Italy eSIM 2026](https://nubotrip.com/milan-malpensa-transfer-luggage-esim/)
- [Lisbon (LIS) Airport Transfer, Luggage & Portugal eSIM 2026](https://nubotrip.com/lisbon-airport-transfer-luggage-esim/)
- [Athens (ATH) Airport Transfer, Piraeus Port Luggage & eSIM](https://nubotrip.com/athens-airport-transfer-ferry-luggage/)
- [Zurich (ZRH) & Geneva (GVA) Transfer, Rail Pass & eSIM 2026](https://nubotrip.com/zurich-geneva-airport-transfer-esim/)
- [Singapore Changi (SIN) Transfer, Jewel Luggage & 5G eSIM](https://nubotrip.com/singapore-changi-airport-transfer-luggage/)
- [Phuket (HKT) & Chiang Mai Transfers, TDAC & 5G eSIM 2026](https://nubotrip.com/phuket-chiang-mai-airport-transfer-esim/)
- [Narita (NRT) vs Haneda (HND) to Tokyo Transfer & eSIM 2026](https://nubotrip.com/narita-vs-haneda-airport-transfer-2026/)
- [Iberia, TAP & Aer Lingus Delay Claim 2026: Up to €600](https://nubotrip.com/iberia-tap-aer-lingus-delay-claim/)
- [Turkish Airlines Delay Claim 2026: EU261 & SHY-Passenger](https://nubotrip.com/turkish-airlines-shy-passenger-compensation/)
### 2026 Global Hub Transfers, Asia Multi-Country eSIM & Short-Notice Delay Guides
- [Frankfurt (FRA) & Munich (MUC) Transfer, Luggage & eSIM](https://nubotrip.com/frankfurt-munich-airport-transfer-luggage/)
- [Vienna (VIE) & Prague (PRG) Transfers, Luggage & eSIM 2026](https://nubotrip.com/vienna-prague-airport-transfer-luggage/)
- [Dublin (DUB) & Edinburgh (EDI) Transfer, Luggage & eSIM](https://nubotrip.com/dublin-edinburgh-airport-transfer-luggage/)
- [NYC JFK & Newark (EWR) Transfer, Luggage & USA 5G eSIM 2026](https://nubotrip.com/new-york-jfk-newark-transfer-luggage/)
- [Los Angeles (LAX) Transfer, Luggage Storage & USA eSIM 2026](https://nubotrip.com/los-angeles-lax-transfer-luggage-esim/)
- [Shanghai (PVG) & Beijing (PEK/PKX) Transfer & No-VPN eSIM](https://nubotrip.com/shanghai-pudong-beijing-airport-transfer/)
- [Ho Chi Minh (SGN) & Hanoi (HAN) Transfer, Fast-Track & eSIM](https://nubotrip.com/ho-chi-minh-hanoi-airport-transfer-esim/)
- [Sydney (SYD) & Melbourne (MEL) Transfer, Luggage & eSIM](https://nubotrip.com/sydney-melbourne-airport-transfer-luggage/)
- [Busan & Jeju Island 2026: KTX Tickets, Transfers & 5G eSIM](https://nubotrip.com/busan-jeju-korea-transfer-esim-guide/)
- [SAS, Finnair & SWISS Flight Delay Claim 2026: Up to €600](https://nubotrip.com/sas-finnair-swiss-flight-delay-claim/)
- [Flight Cancelled <14 Days Before Departure? €600 Cash Guide](https://nubotrip.com/eu-flight-cancelled-less-than-14-days/)
- [Best Asia Multi-Country 5G eSIM 2026 (Japan, Korea, China)](https://nubotrip.com/best-esim-multiple-countries-asia-2026/)


### 2026–2027 Airline Strike, Baggage, Winter Delay & New Year Guides
- [easyJet Strike Compensation 2026–2027: Claim €400 / £350](https://nubotrip.com/easyjet-strike-compensation-claim/)
- [Airline Strike Compensation 2026: Crew vs ATC Strike (€600)](https://nubotrip.com/airline-strike-eu261-compensation-guide/)
- [Delayed or Lost Luggage Claim 2026: Up to €1,600 Receipts](https://nubotrip.com/delayed-luggage-compensation-montreal-convention/)
- [Missed Connecting Flight Rights 2026: Hotel & €600 Cash](https://nubotrip.com/missed-flight-connection-compensation-guide/)
- [Winter Storm Flight Delay Rights 2026: Free Hotel & Refunds](https://nubotrip.com/winter-weather-flight-delay-hotel-rights/)
- [Best Europe 5G eSIM 2027: UK, France, Italy & Switzerland](https://nubotrip.com/new-year-europe-esim-vs-roaming-2027/)
- [Japan Travel Kit 2027: Visit Japan Web, Suica & 5G eSIM](https://nubotrip.com/japan-travel-esim-visit-japan-web-2027/)
- [China 240-Hour Visa-Free Transit 2027: Alipay & No-VPN eSIM](https://nubotrip.com/china-240-hour-visa-free-transit-2027/)

### Chinese Outbound Guides (中文攻略)
- [欧洲英国航班延误取消赔 €600 攻略 2026](https://nubotrip.com/zh/eu261-flight-delay-600-euro/)
- [2026 日本自由行 5G eSIM + VJW + 苹果西瓜卡攻略](https://nubotrip.com/zh/japan-esim-visit-japan-web/)
- [2026 泰国 60 天免签 TDAC 免费官网 + 5G eSIM 攻略](https://nubotrip.com/zh/thailand-tdac-visa-free-esim/)
- [2026 申根签证保险 €30,000 达标 PDF + 31 国 5G eSIM](https://nubotrip.com/zh/schengen-visa-insurance-30000-eur/)
- [2026 韩国首尔电子入境卡 + 仁川 AREX 快线与 5G eSIM](https://nubotrip.com/zh/korea-seoul-esim-arrival-card/)
- [2026 新加坡 30 天免签 SGAC 免费官网 + 樟宜攻略](https://nubotrip.com/zh/singapore-sg-arrival-card-esim/)
- [2026 欧洲火车站行李寄存与一口价机场接机攻略](https://nubotrip.com/zh/europe-luggage-storage-transfers/)
- [2026 英国伦敦 5G eSIM + 希思罗接机与 UK261 赔 £520](https://nubotrip.com/zh/uk-london-esim-uk261-guide/)
- [2026 瑞士防天价漫游 5G eSIM + 瑞士旅行通票攻略](https://nubotrip.com/zh/switzerland-esim-roaming-guide/)
- [2026 外籍亲友/华人回国 240h 免签 + 支付宝外卡 + 免翻墙 eSIM](https://nubotrip.com/zh/china-inbound-240h-family-guide/)
### 2027 eSIM Comparisons, Digital Nomad Visas, Ski Travel & Airline Claims (Wave-13–15 Highlights · 256 Total Canonical English & Chinese Pages)

All **256** canonical English & `zh-CN` travel utility pages integrate with our zero-auth Remote MCP server at `https://nubotrip.com/mcp` (`https://nubotrip.com/api/mcp`) and open JSON API.

- [Yesim vs Airalo vs Saily vs NuboSIM eSIM Comparison 2027](https://nubotrip.com/yesim-vs-airalo-vs-saily-2027/)
- [Best eSIM for Japan 2027 (Docomo/SoftBank/KDDI 5G)](https://nubotrip.com/best-esim-for-japan-2027/)
- [Best eSIM for China 2027 Without VPN](https://nubotrip.com/best-esim-for-china-2027-no-vpn/)
- [Best eSIM for Europe 2027 (31 Countries incl. UK & Switzerland)](https://nubotrip.com/best-esim-for-europe-2027/)
- [Best eSIM for Thailand 2027 (AIS/TrueMove 5G & TDAC)](https://nubotrip.com/best-esim-for-thailand-2027/)
- [UK ETA 2027 Official App & Fee Guide (£16)](https://nubotrip.com/uk-eta-2027-guide/)
- [EU EES Biometrics & ETIAS 2027 Entry Guide](https://nubotrip.com/eu-ees-etias-2027-entry-guide/)
- [2027 春节出境游 5G eSIM + 免签入境与防天价漫游攻略](https://nubotrip.com/zh/spring-festival-2027-outbound-esim-guide/)
- [Thailand DTV Digital Nomad Visa, Insurance & 5G eSIM 2027](https://nubotrip.com/thailand-dtv-digital-nomad-visa-insurance-2027/)
- [Spain & Portugal Digital Nomad Visa Insurance 2027](https://nubotrip.com/spain-portugal-digital-nomad-visa-insurance-2027/)
- [Japan Digital Nomad Visa (6 Months), Insurance & 5G eSIM 2027](https://nubotrip.com/japan-digital-nomad-visa-insurance-esim-2027/)
- [Japan Ski Guide 2027: Hokkaido, Niseko Transfers & 5G eSIM](https://nubotrip.com/japan-ski-hokkaido-niseko-esim-transfer-2027/)
- [Switzerland Alps Ski Guide 2027: eSIM Roaming Trap & Rescue Insurance](https://nubotrip.com/switzerland-ski-alps-esim-insurance-2027/)
- [Virgin Atlantic UK261 Flight Delay & Cancellation Claim (£520)](https://nubotrip.com/virgin-atlantic-uk261-delay-compensation/)
- [SWISS, Austrian & Brussels Airlines EU261 Delay Claim (€250–€600)](https://nubotrip.com/swiss-austrian-brussels-eu261-delay-claim/)
- [2027 欧美航班取消/延误退票与 €600/$600 现金索赔攻略](https://nubotrip.com/zh/us-europe-flight-cancelled-refund-claim-2027/)
### Wave-16 2027 Airline EU261/UK261 & eSIM Guides

- [KLM & Air France EU261 Flight Delay Compensation 2027](https://nubotrip.com/klm-air-france-eu261-delay-compensation-2027/)
- [Lufthansa & Eurowings EU261 Delay Compensation 2027](https://nubotrip.com/lufthansa-eurowings-eu261-delay-compensation-2027/)
- [easyJet & Ryanair UK261 / EU261 Delay Claim 2027](https://nubotrip.com/easyjet-ryanair-uk261-eu261-delay-claim-2027/)
- [Wizz Air & Vueling EU261 Compensation 2027](https://nubotrip.com/wizz-air-vueling-eu261-compensation-2027/)
- [T-Mobile International Roaming vs eSIM 2027](https://nubotrip.com/t-mobile-international-roaming-vs-esim-2027/)
- [Best eSIM for UK & London 2027](https://nubotrip.com/best-esim-for-uk-london-2027/)
- [Best eSIM for South Korea & Seoul 2027](https://nubotrip.com/best-esim-for-korea-seoul-2027/)
- [Best eSIM for USA Travel 2027](https://nubotrip.com/best-esim-for-usa-travel-2027/)


### Wave-17 2027 Global Airline Claims & City eSIM Guides

- [American Airlines, Delta & United Cancelled Flight Refund 2027](https://nubotrip.com/american-airlines-delta-united-cancelled-flight-refund-2027/)
- [Emirates, Qatar Airways & Etihad Flight Delay EU261 Guide 2027](https://nubotrip.com/emirates-qatar-etihad-flight-delay-eu261-2027/)
- [Air Canada APPR & EU261 Flight Delay Compensation 2027](https://nubotrip.com/air-canada-appr-eu261-delay-compensation-2027/)
- [Singapore Airlines, Cathay Pacific, ANA & JAL Delay Rights 2027](https://nubotrip.com/singapore-airlines-cathay-ana-jal-delay-rights-2027/)
- [Best eSIM for Italy, Rome & Milan 2027](https://nubotrip.com/best-esim-for-italy-rome-milan-2027/)
- [Best eSIM for France & Paris 2027](https://nubotrip.com/best-esim-for-france-paris-2027/)
- [Best eSIM for Spain, Barcelona & Madrid 2027](https://nubotrip.com/best-esim-for-spain-barcelona-madrid-2027/)
- [Best eSIM for Vietnam, Singapore & Southeast Asia 2027](https://nubotrip.com/best-esim-for-vietnam-singapore-southeast-asia-2027/)
### Wave-18 2027 Native Chinese Outbound Guides (中文出境攻略)

- [2026年11月日本免税新政（出境核验退税）全攻略](https://nubotrip.com/zh/japan-tax-free-2026-nov-reform-guide/)
- [2027 欧洲法意西 5G eSIM + 门票预约与防盗攻略](https://nubotrip.com/zh/europe-france-italy-spain-esim-tickets-2027/)
- [2027 美国东西岸 5G eSIM + ESTA 入境与医疗险攻略](https://nubotrip.com/zh/usa-west-east-esim-esta-insurance-2027/)
- [2027 澳大利亚与新西兰 5G eSIM + ETA 电子签与生物检疫攻略](https://nubotrip.com/zh/australia-new-zealand-esim-eta-2027/)
- [2027 迪拜阿联酋免签 + DXB 机场接机与 5G eSIM 攻略](https://nubotrip.com/zh/dubai-uae-visa-free-esim-transfer-2027/)
- [2027 越南电子签 E-Visa + Grab 打车与 5G eSIM 攻略](https://nubotrip.com/zh/vietnam-evisa-esim-grab-2027/)
- [2027 港澳台出行 5G eSIM + 八达通与高铁通票攻略](https://nubotrip.com/zh/hk-macau-taiwan-esim-pass-2027/)
- [荷航、法航与汉莎航班延误/取消赔付 €600 索赔攻略](https://nubotrip.com/zh/klm-airfrance-lufthansa-delay-claim-600-eur/)
### Wave-19 2027 Carrier Roaming, eSIM Comparisons, Airline Claims & Destination Guides

- [Airalo vs Saily vs Nomad vs Yesim eSIM (2027 Comparison)](https://nubotrip.com/airalo-vs-saily-vs-nomad-esim-2027/)
- [UK Carrier Roaming (EE, Vodafone, Three, O2) vs 5G eSIM 2027](https://nubotrip.com/vodafone-o2-ee-three-uk-roaming-vs-esim-2027/)
- [Canada Roaming (Rogers, Bell, Telus) vs 5G eSIM 2027](https://nubotrip.com/rogers-bell-telus-roam-like-home-vs-esim-2027/)
- [Australia Roaming (Telstra, Optus, Vodafone) vs 5G eSIM 2027](https://nubotrip.com/telstra-optus-vodafone-australia-roaming-vs-esim-2027/)
- [Jet2, TUI Airways & Norwegian Flight Delay Claim 2027 (UK261/EU261)](https://nubotrip.com/jet2-tui-norwegian-eu261-uk261-delay-claim-2027/)
- [Overnight Flight Delay Hotel, Meal Voucher & Cash Rights (EU261 2027)](https://nubotrip.com/flight-delayed-overnight-hotel-meal-vouchers-eu261-2027/)
- [Best 5G eSIM for Switzerland Ski, Zurich & Geneva 2027](https://nubotrip.com/best-esim-for-switzerland-ski-zurich-geneva-2027/)
- [Best 5G eSIM for Australia (Sydney & Melbourne) + ETA 2027](https://nubotrip.com/best-esim-for-australia-sydney-melbourne-2027/)
### Wave-20 2027 Nomad Insurance, Asia/Dubai Airport Transfers & Digital Nomad Guides

- [SafetyWing Nomad Insurance 2027: Instant Visa Letter, Coverage & Exclusions](https://nubotrip.com/safetywing-nomad-insurance-review-2027-visa-letter/)
- [Tokyo Narita (NRT) Airport Transfer 2027: Keisei Skyliner vs N'EX vs Limousine Bus](https://nubotrip.com/tokyo-narita-skyliner-nex-limousine-bus-2027/)
- [Osaka Kansai (KIX) to Namba & Kyoto 2027: Haruka vs Rapi:t Airport Transfer](https://nubotrip.com/osaka-kansai-haruka-rapit-airport-transfer-2027/)
- [Bangkok Airport (BKK / DMK) Transfer, Free TDAC & 5G eSIM (2027 Guide)](https://nubotrip.com/bangkok-suvarnabhumi-don-mueang-transfer-esim-2027/)
- [Dubai Airport (DXB) Transfer, 5G eSIM, RTA Nol Card & Desert Safari (2027)](https://nubotrip.com/dubai-airport-dxb-transfer-esim-desert-safari-2027/)
- [Italy, Greece & Croatia Digital Nomad Visas 2027 (+ Insurance Checklist)](https://nubotrip.com/italy-greece-croatia-digital-nomad-visa-insurance-2027/)
- [Bali Indonesia 2027 Entry: e-VOA, B211A / E33G Nomad Visa, 5G eSIM & Insurance](https://nubotrip.com/bali-indonesia-b211a-e33g-nomad-visa-esim-insurance-2027/)
- [Mexico, Colombia & Costa Rica 2027: Digital Nomad eSIM & Insurance Kit](https://nubotrip.com/mexico-colombia-costa-rica-digital-nomad-esim-insurance-2027/)
### Wave-21 2027 Cruise/In-Flight eSIM & International Car Rental Guides

- [Cruise Ship & In-Flight eSIM 2027: GigSky Cruise + Land vs Ship Wi-Fi](https://nubotrip.com/cruise-ship-inflight-esim-gigsky-2027/)
- [International Car Rental Guide 2027: IDP Rules, Insurance Traps & EconomyBookings](https://nubotrip.com/international-car-rental-idp-insurance-guide-2027/)
### Wave-22 2027 Native Chinese Outbound Guides (中文出境攻略 Wave-22)

- [2027 东京成田/羽田机场进市区攻略：Skyliner、N’EX、西瓜卡与 5G eSIM](https://nubotrip.com/zh/tokyo-narita-haneda-skyliner-suica-2027/)
- [2027 大阪关西机场（KIX）到难波/京都攻略：Haruka、Rapi:t 与 eSIM](https://nubotrip.com/zh/japan-osaka-kyoto-haruka-esim-2027/)
- [2027 泰国曼谷/普吉/清迈自由行：免签 TDAC、机场接机避坑与 5G eSIM](https://nubotrip.com/zh/bangkok-phuket-chiangmai-transfer-esim-2027/)
- [2027 新加坡免签 30 天全攻略：SGAC 电子入境卡、樟宜交通与 5G eSIM](https://nubotrip.com/zh/singapore-changi-transfer-esim-pass-2027/)
- [2027 韩国首尔自由行：仁川机场 AREX 直通列车、明洞弘大交通与 5G eSIM](https://nubotrip.com/zh/korea-incheon-arex-seoul-esim-2027/)
- [2027 国际邮轮上网省钱攻略：GigSky 海上邮轮 eSIM 对比船上天价 Wi-Fi](https://nubotrip.com/zh/cruise-ship-esim-gigsky-2027/)
- [2027 出国自驾租车攻略：驾照翻译件 vs IDP、全险避坑与全球比价](https://nubotrip.com/zh/international-car-rental-idp-2027/)
- [2027 SafetyWing 境外医疗险中文全评测：申根签证保单/数字游民实测](https://nubotrip.com/zh/safetywing-nomad-insurance-cn-2027/)


### Wave-23 2027 Global eSIM Destination Guides & APAC/Australia Flight Delay Claims
- [Best 5G eSIM for Turkey 2027 (Istanbul, Antalya, Cappadocia)](https://nubotrip.com/best-esim-for-turkey-istanbul-2027/)
- [Best 5G eSIM for Bali & Indonesia 2027 (Telkomsel 5G & Zero IMEI Queues)](https://nubotrip.com/best-esim-for-bali-indonesia-2027/)
- [Best 5G eSIM for Mexico 2027 (Cancun, CDMX, Tulum, Cabo)](https://nubotrip.com/best-esim-for-mexico-cancun-cdmx-2027/)
- [Best 5G eSIM for Canada 2027 (Toronto, Vancouver + Official CAD $7 eTA)](https://nubotrip.com/best-esim-for-canada-toronto-vancouver-2027/)
- [Best 5G eSIM for New Zealand 2027 (Auckland, Queenstown + Official NZeTA)](https://nubotrip.com/best-esim-for-new-zealand-auckland-queenstown-2027/)
- [Unlimited Travel eSIMs in 2027: Holafly vs Saily vs Airalo vs Yesim FUP & Price Comparison](https://nubotrip.com/holafly-vs-saily-vs-airalo-vs-yesim-unlimited-esim-2027/)
- [Qantas, Jetstar & Virgin Australia Delay / Cancellation Rights (2027 Guide)](https://nubotrip.com/qantas-jetstar-virgin-australia-flight-delay-refund-2027/)
- [Scoot, AirAsia & Cebu Pacific Delay / Cancellation Rights (2027 Guide)](https://nubotrip.com/scoot-airasia-cebu-pacific-flight-delay-refund-2027/)
