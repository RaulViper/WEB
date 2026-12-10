---
titulo: "The price problem: why the fare-filing model fell short"
resumen: "26 booking classes are not enough to price what each passenger expects today. First chapter of our practical guide to NDC and ONE Order."
autor: "Luis R. Velázquez"
fecha: 2026-12-10
etiquetas:
  - "NDC"
  - "ONE Order"
  - "Revenue Management"
publicado: true
---

An airline prices a seat today with a mechanism from 1980: filed fares. Revenue Management defines a fare per origin-destination pair, attaches it to a reservation booking designator (RBD), and files it through ATPCO so GDSs and agencies can look it up. That mechanism has a hard limit: 26 booking classes per flight.

26 fixed prices aren't enough to represent what a passenger is willing to pay today. A traveler booking two days out for business, one booking sixty days out with the whole family, and one comparing prices across four sites before deciding, all fall into the same bucket of 26 options. The system doesn't distinguish context — only availability.

The result is margin leakage in both directions. You sell cheap to someone who would have paid more, and you sell expensive — or don't sell at all — to someone who would have bought at a slightly different price. In an industry where operating margin was $7.20 per passenger in 2025, that mismatch isn't a cosmetic detail.

There's a second symptom, more visible to the passenger: the same seat shows up at different prices depending on the channel. An airline's direct site, the GDS a traditional agency uses, and an NDC aggregator can all display different fares for the same flight, the same date and the same time, because each channel carries different commission rules, distribution surcharges, and content levels. The passenger doesn't see a pricing strategy. They see inconsistency.

**EXAMPLE — One route, two prices from the same charge (real case)**

Lufthansa Group charges a Distribution Cost Charge (DCC) of €16 per ticket on bookings made through a classic GDS — Amadeus, Sabre, or Travelport —, in effect since September 2015 for Lufthansa, Swiss, Austrian Airlines, and Brussels Airlines. That same ticket, bought through the airline's direct channel, doesn't pay the charge. Two channels, one flight, a €16 difference that has nothing to do with yield management and everything to do with distribution economics — one that passengers rarely understand unless someone explains it.

**EXERCISE — Map the leakage in your own channel**

Pick a route you know well. Note the price for the same date and class across three channels: the direct site, a GDS, and an NDC channel or aggregator if you have access. Next to each price, write down which commission rules, surcharges, or content differences explain it. If you can't explain the difference in one sentence — like the DCC in the example above — that's your first sign of an ungoverned price problem.

**CHECKLIST — Five signs you have a price problem**

- You depend on 26 or fewer booking classes to represent your entire commercial strategy.

- Launching a new promotion takes more than a week because fares have to be re-filed.

- You get parity complaints between your direct site and agencies, and have no formal process to resolve them.

- You don't know, without manually checking, what percentage of your sales today goes through NDC versus classic EDIFACT/GDS.

- Your Revenue Management team still talks in terms of "bucket" and "class" instead of "offer" and "context".
