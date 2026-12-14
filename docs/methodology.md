# How land value and land value tax revenue are estimated

*Version 0.2 (beta), December 2026. Council-area level only.*

This page explains, in plain English, how the map's numbers are produced, where every input comes from, and how far they can be trusted.

## In one paragraph

A land value tax, as proposed by Henry George, charges the annual rental value of land: what a site would rent for if it were bare, with no buildings or other improvements on it. Scotland has no official register of land values, so this site estimates them. For homes, the model takes average house prices and subtracts the depreciated cost of rebuilding the house (the 'residual' method), using real floor areas from 1.3 million energy performance certificates. For shops, offices, factories and other non-domestic property, it takes a share of the official rateable value, which is already an annual rent. For farmland, it uses agents' published prices per acre by region, for other rural land a cautious bare-land value, and for vacant and derelict sites in towns a discounted housing land value. The model turns everything into an annual land rent, adds it up for each of the 32 council areas, and lets you choose what share a tax would collect and which existing taxes it would replace. Because each step needs judgement, the site shows a cautious, central and generous estimate.

## Headline results (central estimate, with range)

| | Cautious | Central | Generous |
|---|---|---|---|
| Capital value of land, all of Scotland | £165bn | £286bn | £410bn |
| Annual rental value of land today | £6.0bn | £11.3bn | £17.7bn |
| Annual rental value once council tax and business rates are scrapped | £8.5bn | £15.7bn | £23.8bn |
| Share of land rent needed to replace council tax and business rates (£6.5bn), after knock-on effects | 82% | 42% | 27% |

Council tax billed in 2025-26 was £3.39bn and the non-domestic rates contributable amount for 2025-26 was £3.08bn. On the central estimate, a tax collecting just over two-fifths of Scotland's land rent would raise the same as both taxes together, after the knock-on effects described below. On the cautious estimate it would take over four-fifths. Without the knock-on effects the shares would be 108%, 57% and 37%.

### What changed in version 0.2

Version 0.2 replaces the single house-size assumption with real floor areas, prices flats and houses separately, and adds vacant and derelict land in towns.

| | Version 0.1 | Version 0.2 | Change |
|---|---|---|---|
| Annual rental value of land, central | £11.8bn | £11.3bn | −£0.4bn (−4%) |
| Range, cautious to generous | £6.3bn to £18.2bn | £6.0bn to £17.7bn | about −£0.3bn to −£0.5bn |
| Capital value of land, central | £297bn | £286bn | −£11bn |
| Share of land rent to replace council tax and business rates, central | 55% | 57% | +2 points |

Why it moved:

- **Homes are slightly bigger than previously assumed.** The average across Scotland's stock is about 92 m², against the 90 m² assumed in version 0.1. Rural homes are much bigger (about 106 to 111 m² in Aberdeenshire, Orkney and the Western Isles) and city homes smaller (77 m² in Glasgow).
- **Flats cost more to build per m² than houses**, so costing them separately raises building values a little in flat-heavy places.
- Together these lower the land rent from homes by £0.5bn (central). The effect is uneven: estimated land rent falls by 10 to 21% in rural councils such as the Western Isles, Aberdeenshire, the Borders and Highland, and rises by 9 to 27% in places with smaller homes, such as Glasgow, North Lanarkshire, Dundee and West Dunbartonshire.
- **Vacant and derelict land adds about £0.1bn** a year (£0.02bn to £0.27bn across the range), mostly in Glasgow and North Lanarkshire.

The range is still wide. Better floor areas improve the pattern between councils more than they narrow the national range, which is mainly driven by the rebuild cost, depreciation and the non-domestic land share.

## Why annual rental value, not capital value

Georgist land value tax is a charge on land rent. Measuring rent directly has a second advantage: when a land value tax is introduced, the selling price of land falls, because buyers pay less for land that carries a tax. Annual rental value is far less affected by this, so a revenue estimate based on rent is more robust than one based on today's selling prices. The map still shows capital values because they are easier to picture.

## Step 1: Homes (residual valuation)

For each council area:

1. **Average house price.** UK House Price Index, December 2025, from HM Land Registry, Registers of Scotland and ONS.
2. **Building value per home** = (share of houses × house floor area × house rebuild cost + share of flats × flat floor area × flat rebuild cost) × (1 − depreciation).
   - **Floor areas come from energy performance certificates (EPCs).** The Scottish Government publishes every current domestic EPC (Q4 2016 to Q3 2026, about 1.5 million homes). The model takes the latest certificate for each home and work out, for each council, the average floor area of houses (including bungalows) and of flats (including maisonettes). 1.32 million certificates are used, about 48% of Scotland's homes. Floor areas below 15 m² or above 1,000 m² are dropped as likely errors, and 12% of certificates have no council recorded and are left out.
   - **The mix of flats and houses comes from the Scottish House Condition Survey** 2022-2024 local authority tables (Table 4), not from the EPCs. Flats are sold and let more often, so they are over-represented among EPCs: 64% of Aberdeen's certificates are for flats, against 42% of its homes. Using the survey's mix corrects this. The survey samples about 250 homes per council, so each council's flat share is uncertain by a few percentage points.
   - The result is an average floor area per home for each council, from 77 m² in Glasgow to 111 m² in Aberdeenshire and Orkney (92 m² across Scotland). The three estimates multiply it by 1.05 / 1.00 / 0.95 (cautious / central / generous), to allow for the gap between EPC floor area and the gross internal area that build costs are quoted on, and for homes with EPCs differing in size from those without.
   - Rebuild cost, houses: £1,900 / £1,750 / £1,600 per m². Flats: £2,300 / £2,100 / £1,900 per m². BCIS-based new-build costs for Q2 2025 to Q1 2026 are £1,475 to £1,699 per m² for estate housing and £1,742 to £2,092 for flats (City of Edinburgh Council, *Cost of works*), plus roughly 10 to 15% for fees and external works.
   - Depreciation of the existing stock: 20% / 30% / 40% (cautious / central / generous). Most Scottish homes were built before 1982. This is still one figure for all of Scotland (see 'What would make this more accurate').
3. **Land value per home** = house price − building value, but never less than 15% / 10% / 5% of the price. That floor reflects that every plot has some value, even where homes sell for less than it would cost to build them.
4. **Total residential land value** = land value per home × number of dwellings (National Records of Scotland, 2025).
5. **Annual land rent** = land value × a net rental yield of 4.5% / 4% / 3.5%.

On the central estimate this gives an average land share of house prices of about 40% across Scotland, ranging from around 10% in Inverclyde and the Western Isles to around 60% in Edinburgh and Midlothian. That pattern is what land economics predicts: building costs are similar everywhere, so price differences between places are mostly differences in land value.

## Step 2: Non-domestic property

Rateable value is the assessors' estimate of a property's annual rent. The model uses the total rateable value for each council after the 2026 revaluation (Scottish Government, *Non-domestic rates revaluation 2026 statistics*, Table 2.1).

- **Land share of rent:** 20% / 30% / 40%. This is the least evidenced assumption in the model. The share is much higher in city centres than on industrial estates, and a later version should vary it by property type and location.
- £962m of rateable value for designated utilities (networks such as electricity, gas, water and rail, valued nationally) is not assigned to any council and is left out. This makes the estimate more cautious.
- Capital values for display use a yield of 6.5% / 6% / 5.5%.

Some councils contain very large individual properties, which makes their non-domestic base unusually large for their size.

## Step 3: Farmland

- **Areas:** June Agricultural Census 2025 (Scottish Government), Table 16, for 14 agricultural sub-regions: crops, fallow and short-term grass ('arable'), permanent grassland ('pasture'), and rough and common grazing.
- **Sharing out between councils:** sub-regions cover several councils (for example Clyde Valley covers eight), so each sub-region's farmland is shared out in proportion to each council's rural area. Rural area is the council's land area minus 0.06 hectares of settled land per dwelling, which roughly matches the share of Scotland that is built up.
- **Prices:** Strutt & Parker, *Scottish Farmland Market Review*, February 2026. Arable and pasture prices per acre by region, using the bottom quartile, average and top quartile for the three estimates. These are agents' opinions of bare land values, excluding houses and buildings.
- **Hill and rough grazing:** £500 / £1,250 / £2,500 per hectare. No published average exists, and agents describe these values as very location-specific.
- **Annual rent:** 1% / 1.5% / 2% of capital value. Farmland sells for far more than its farming rent justifies, partly because of tax advantages and non-farming demand, so a low yield is appropriate.

## Step 4: Other rural land

Woodland, moorland and other land outside agricultural holdings is valued at £1,000 / £2,500 / £5,000 per hectare of bare land, with the same 1% / 1.5% / 2% yield. Trees are an improvement, like a building, so they are excluded. For comparison, the Scottish Land Commission's *Rural Land Market Data Report 2025* gives a 2024 median forestry sale price, with trees, of £10,345 per hectare.

## Step 5: Vacant and derelict land in towns

The *Scottish Vacant and Derelict Land Survey 2025* (Scottish Government, September 2026) records 8,591 hectares of derelict and urban vacant land. Most of it pays no council tax or business rates, so Steps 1 and 2 miss it, but a land value tax would apply to it.

- **Area:** urban vacant land (Table 2) plus derelict land within settlements (Table 7) for each council: 4,972 hectares in all, with the most in North Lanarkshire (854 ha), Glasgow (741 ha) and Dumfries and Galloway (539 ha). Derelict land in the countryside, such as former opencast coal sites, is already counted as other rural land in Step 4. The 7 hectares in Loch Lomond and the Trossachs National Park are added to Stirling.
- **Value:** what the land would be worth as housing land (the council's land value per home from Step 1 × 30 homes per hectare), times 15% / 30% / 45%. The discount reflects clearing and decontamination costs and the fact that much of it will not be built on soon: of the land with known potential, 21% is developable within 5 years, 35% in 5 to 10 years, 30% is undetermined and 13% is uneconomic to develop (Table 16).
- **Annual rent:** the residential yield of 4.5% / 4% / 3.5%.
- Four councils (Clackmannanshire, Falkirk, Inverclyde and West Lothian) did not send a 2025 return, and Orkney's figures date from 2022. The survey carries their earlier figures forward.

This adds about £0.1bn a year to Scotland's land rent on the central estimate. Small nationally, but a land value tax would give owners of these sites a reason to use or sell them, which is one of its main arguments.

## Step 6: Existing taxes it could replace

- **Council tax, 2025-26.** For each council: chargeable dwellings in each band (September 2025) × that council's charge for each band. This gives a gross figure before discounts and Council Tax Reduction. The model then scales every council by the same factor (0.82) so that the Scotland total matches the £3.39bn net amount actually billed (*Council Tax Collection Statistics 2025-26*). Councils with more single-person discounts or reductions will be slightly overstated, and others understated.
- **Non-domestic rates, 2025-26.** The contributable amount for each council, which is the gross bill less reliefs (*Non-domestic rates income statistics*, Table 2). Non-domestic rates are pooled and redistributed nationally, so a council-level comparison shows where the tax base sits, not what each council keeps.

## Knock-on effects

A land value tax changes the rest of the tax system in two ways, and the site includes both by default. Each has cautious, central and generous values in `pipeline/assumptions.json`.

**1. Land rent rises when council tax and business rates go.** Today's house prices and rateable values are measured with council tax and business rates in place, and both taxes are largely priced in: buyers pay less for a home with a higher council tax bill, and business tenants pay less rent where rates are higher. Scrap them and the same land is worth more. The site adds back 30% / 60% / 90% of council tax and 50% / 75% / 100% of business rates as extra land rent (cautious / central / generous), in proportion to how much of each tax is replaced.

- Studies abroad often find property taxes priced in almost pound for pound (Oates, 1969; Palmon and Smith, 1998; Høj, Jørgensen and Schou, 2018). UK evidence points the same way but suggests buyers may under-weight council tax (Drayton, Levell and Sturrock, 2024). These are summarised in section 8 of the Scottish Government's *Revaluation and reform of council tax in Scotland: design considerations and potential impacts*.
- For business rates, much of the burden passes to property owners through lower rents in the long run (Bond, Denny, Hall and McCluskey, 1996; Mirrlees Review, *Tax by Design*, 2011, chapter 16). A study for the British Property Federation (Regeneris, 2016) put it at about 75% within two to three years.

On the central estimate this adds £4.3bn a year of land rent when both taxes are replaced (£2.6bn cautious, £6.1bn generous).

**2. Other taxes on land shrink.** Some land rent is already taxed today, and those taxes fall as a land value tax takes more of the rent:

- **Income tax on private landlords.** Landlords deduct the land value tax from their rental profits. 13% of households rent privately (*Scottish Household Survey 2023*); owner-occupied and social homes pay no tax on their land rent today. The lost tax is 35% / 30% / 25% of the land value tax on privately rented homes, less the tax on the higher rents landlords receive once council tax goes. As a check, HMRC's *Property rental income statistics* put Scotland at 5% of £59bn of unincorporated property income (about £3bn).
- **Corporation tax and business income tax.** Businesses deduct the land value tax from profits, less the business rates it replaces, which were already deductible. 80% / 70% / 60% of non-domestic, farm and other land is assumed to belong to taxpaying businesses rather than public bodies and charities, taxed at 25% / 22% / 19%.
- **LBTT, capital gains tax and inheritance tax.** These are charged on prices, and the land part of prices falls as the land value tax is priced in: land prices change by (1 − share collected) × (1 + the rise in land rent from part 1). The land part is the model's land share of house prices for LBTT and, with 40% / 33% / 25% of estates held as property, for inheritance tax; 35% / 25% / 15% of capital gains tax is assumed to come from land. GERS 2025-26 amounts are used and shared between councils by land value.

On the central estimate, at the 42% needed to replace council tax and business rates, other taxes on land raise about £0.1bn less. At 100% they raise about £1.4bn less. The effect is smaller than it might seem because part 1 pushes land prices up, and because businesses no longer deduct business rates.

The headline figures, the map, the council table and details, and the tax swap all include both effects. In the tax swap, part 1 scales with how much of council tax and business rates is cut, and part 2 leaves out any tax that is already cut. The optional land rent uplift below then applies only to the other taxes cut, so nothing is counted twice.

## Swapping other taxes for a land value tax

The 'Swap other taxes' section works at Scotland level. It uses *Government Expenditure and Revenue Scotland 2025-26* (GERS, Scottish Government, August 2026), which estimates all public sector revenue raised in Scotland: £98.3bn including a geographical share of North Sea revenue, of which £81.6bn is taxes.

- **What Holyrood could do now** offers sliders for the five taxes the Scottish Parliament controls: Scottish income tax on earnings and pensions (£20.3bn of liabilities), council tax (£3.3bn), non-domestic rates (£3.2bn), Land and Buildings Transaction Tax (£1.0bn) and Scottish Landfill Tax (£0.06bn). Together these are about 28% of revenue raised in Scotland.
- **Full Georgist Scotland** adds every UK tax that GERS attributes to Scotland, such as VAT (£16.3bn) and National Insurance (£15.2bn). Cutting these would need powers held at Westminster, so this view is a thought experiment.
- North Sea revenue, non-tax revenue and the VAT refunds accounting item are kept as they are.

Revenue adds up as follows: £27.8bn of devolved taxes, £51.0bn of UK taxes and the £2.7bn VAT refunds item make the £81.6bn of taxes. North Sea revenue adds £3.2bn and non-tax revenue £13.6bn, for £98.3bn in all. Non-tax revenue is mostly the gross operating surplus of public bodies and public corporations such as Scottish Water (£9.8bn), plus interest and dividends (£3.5bn).

### Rent Scotland already collects

Some public revenue already works like a charge on land or natural resources. None of it is a land value tax, and it is kept as it is in the swap:

- **North Sea oil and gas revenue**, £3.2bn in 2025-26 on a geographical share (GERS). These are taxes on extracting a natural resource, so economists treat them as resource rent.
- **Crown Estate Scotland** manages the seabed out to 12 nautical miles, most of the foreshore and four rural estates, and leases them out. Its net revenue profit was about £131m in 2024-25 (*Crown Estate Scotland Annual Report and Accounts to 31 March 2025*), and it is paid to the Scottish Government.
- **ScotWind**, Crown Estate Scotland's 2022 auction of seabed areas for offshore wind, raised £755m in one-off option fees. The Scottish Government is spending them over several years (Scottish Government, FOI release 202600514906, and *Scottish Budget 2025-26*, Annex A).

For any set of cuts, the site shows the share of Scotland's annual land rent (Steps 1 to 5, after any allowance or exemption) a land value tax would need to collect to keep total revenue unchanged. Above 100%, land rent on those assumptions cannot replace the cuts, and the shortfall is shown.

GERS measures council tax and non-domestic rates on a slightly different accounting basis from the council-level figures used in the map (£3.30bn and £3.18bn, against £3.39bn billed and £3.08bn contributable). The differences are small and do not affect the conclusions.

## Optional land rent uplift

Off by default and clearly labelled on the site.

Georgists argue that taxes on wages, trade and buildings are ultimately borne partly by landowners: a business or household can only pay so much for a location, so the more they pay in other taxes, the less they can pay in rent. Remove those taxes and competition for good locations pushes land rents up. Some Georgist writers take this to its limit as 'all taxes come out of rent' (for example Mason Gaffney, *The Hidden Taxable Capacities of Land*, 2009, and Fred Harrison's work for the Land Research Trust), which would mean cutting £1 of other taxes adds £1 to land rent.

Mainstream evidence supports a partial version of this for property taxes. Business rates in the UK are largely passed back to property owners through lower rents over time (Bond, Denny, Hall and McCluskey, *Who pays business rates?*, Fiscal Studies, 1996; Mirrlees Review, *Tax by Design*, 2011, chapter 16). For taxes on wages and spending the effect is much less certain and is disputed.

The site therefore lets you choose what share of each £1 of tax cut becomes extra land rent (0 to 100%, 50% when switched on). The extra rent is added to the land rent available to tax. Council tax and business rates are left out of this switch, because the knock-on effects above already cover them. Treat results with this switched on as an illustration of the Georgist argument, not a forecast.

## Public spending context

The 'Where the money goes' panel shows total managed expenditure for Scotland in 2025-26 from GERS (£123.6bn), by function and split between devolved spending (Scottish Government, councils and devolved public bodies, £75.1bn) and reserved spending by UK Government bodies (£48.5bn). With revenue of £98.3bn, including a geographical share of North Sea revenue, GERS estimates a net fiscal balance of −£25.3bn, or −10.9% of Scottish GDP, against −4.2% for the UK as a whole.

It is there for context only.

Two category names are simplified from GERS: "Pensions, benefits and social care" is GERS "Social protection", and "Police, courts, prisons and fire services" is GERS "Public order and safety".

### Borrowing

The gap between spending and revenue (−£25.3bn in 2025-26) is a notional deficit. Scotland's share of public spending is funded through the UK, so in practice the gap is met by UK government borrowing.

The Scottish Government's own borrowing powers are tightly limited by the Fiscal Framework. Capital borrowing is capped at £491.2m in 2026-27, within a total limit of £3.27bn; since the 2023 Fiscal Framework review both limits rise each year with inflation. Resource borrowing (for day-to-day spending) is capped at £600m a year in 2023-24 prices (£628.9m in 2025-26), and can be used only for cash management or to cover shortfalls when tax and social security forecasts turn out wrong (Scottish Government, *Fiscal framework outturn report: 2026*; *Scottish Budget 2025 to 2026: Scottish Government borrowing*). Holyrood therefore could not borrow to cover a shortfall from a tax swap, which makes the reliability of land value tax revenue as important as its size.

Georgists also point to land value capture: public investment such as new roads, railways and housing schemes raises the value of nearby land, and a land value tax recovers part of that rise. It is a way of paying for infrastructure that would otherwise be paid for by borrowing. A land value tax changes how money is raised, not how much is spent, so the site has no spending sliders.

GERS is an official statistic, but it is contested. It describes Scotland's public finances as part of the UK: some reserved spending (such as defence and debt interest) and some revenue (such as corporation tax and North Sea revenue) are allocated to Scotland by population or modelled estimates rather than measured, and the figures say nothing directly about how finances would look under different constitutional arrangements. The site takes no position on that debate.

## Policy settings on the map

- **Share of land rent collected:** 0 to 100%. 100% is full Georgist rent capture.
- **Valuation assumptions:** cautious, central or generous, as above.
- **Tax-free land value per home:** removes up to this much land value from each home before tax, using the council's average land value per home.
- **Exempt farmland and rural land:** removes Steps 3 and 4 from the tax base. Vacant and derelict land in towns stays in.
- **Taxes replaced:** council tax and/or non-domestic rates.

## What the estimates do not do

- **No individual properties.** Every figure is a council-area total or average. Nothing here is, or should be read as, a tax bill for any home, business or farm.
- **Mostly static.** Apart from the knock-on effects and the optional land rent uplift, the estimates do not model how prices, rents, building or behaviour would respond to a reform, how a transition would work, or deferral schemes for people who are asset-rich and income-poor.
- **Averages hide variation.** A council's average house price hides big differences between neighbourhoods. The next version will work at data-zone level (neighbourhoods of a few hundred homes) to show this.
- **Assumptions drive the answer.** The ranges are wide because the land share of non-domestic rents and the building value of homes (rebuild costs and depreciation) are genuinely uncertain. They are not statistical confidence intervals.

## How this compares with earlier work

The Scottish Land Commission's 2018 research report, *Land Value Tax Policy Options for Scotland*, set out options for a land value tax and how it could be administered. It used a residual model for residential development land but did not publish a total land value for Scotland, so there is no official figure to benchmark against directly. Its figures for existing taxes (about £2.1bn of council tax billed and a £2.8bn non-domestic rates base in 2016-17) are consistent with the growth to today's £3.4bn and £3.1bn. Benchmarking these totals against an independent estimate is a priority before public launch.

## What would make this more accurate

The estimates are only as good as the data behind them. Here is what would improve them, in three groups. Everything listed is data the model does not use yet.

Already included since version 0.2: real floor areas from Domestic Energy Performance Certificates, the mix of flats and houses from the Scottish House Condition Survey, and the Scottish Vacant and Derelict Land Survey 2025 (see Steps 1 and 5).

### 1. Open data not yet used

| Data | What it would improve | Status |
|---|---|---|
| Age of homes (EPC construction age bands, House Condition Survey Table 3) | Depreciation that varies by council instead of one figure for Scotland. Needs evidence on how much value older buildings really lose, since many pre-1919 tenements and villas sell for more than newer homes. | Data in hand; the depreciation evidence is the gap. |
| EPC data zone codes | Neighbourhood floor areas, and recovering the 12% of certificates with no council recorded (about half have a data zone code). | Data in hand, planned for the data-zone version. |
| Vacant and Derelict Land Survey site register | Values for each site by location instead of a council average. | Open on the Spatial Hub; not yet added. |
| NRS small area dwelling estimates and Registers of Scotland data-zone house prices | Neighbourhood-level estimates instead of council averages. | Open, planned for the data-zone version. |
| ONS Standard Area Measurements | Exact land areas, replacing figures copied from a secondary source. | Open, easy fix. |

### 2. Data that exists but is paid for or restricted

- **Sale-by-sale property prices** from Registers of Scotland. Published averages are free, but full transaction data with property details is sold commercially. It would allow land values to be estimated statistically from prices, rather than by subtracting building costs.
- **Professional rebuild cost tables** (BCIS). Detailed costs by house type, age and region are behind a subscription. The model currently uses summary rates republished by a council.
- **The full non-domestic valuation roll with rental evidence.** Individual entries can be looked up free on the Scottish Assessors' portal, but bulk data is sold, and the rental evidence behind each valuation is not published. This would let the land share of rent vary by property type and street, which is the model's least evidenced assumption.
- **Commercial rents and yields** from property data companies, to check the yields used to turn values into rents.
- **Land sale prices with land type.** Rural land sales are registered, but prices by land type (hill, arable, forestry) are only available as small samples in agents' reports and the Scottish Land Commission's market reports.

### 3. Data that does not exist yet

- **An official land-only valuation.** This is the biggest gap. No public body in Scotland values land separately from buildings. The Scottish Land Commission's *A five-year route to modernising land tax administration* (August 2026) notes that about 90% of Scotland's land area, mainly farmland and woodland, is not on any valuation roll, and that council tax still uses 1991 values. A land value tax would need a regular, public land valuation, and building one would also make estimates like these far more reliable.
- **An up-to-date valuation of homes.** Council tax bands have not been revalued since 1991, so there is no current official value for each home.
- **Complete land ownership and use data** linked to values, for every parcel, including land that has never been sold.

## Sources

All Crown copyright, used under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/), except where noted.

- National Records of Scotland, *Households and dwellings in Scotland, 2025*.
- National Records of Scotland, *Mid-2025 population estimates*.
- HM Land Registry, Registers of Scotland and ONS, *UK House Price Index*, December 2025.
- Scottish Government, *Council Tax datasets*: chargeable dwellings September 2025; Council Tax by band 2025-26.
- Scottish Government, *Council Tax Collection Statistics 2025-26*.
- Scottish Government, *Non-domestic rates income statistics*, August 2026 update.
- Scottish Government, *Non-domestic rates revaluation 2026 statistics*.
- Scottish Government, *Results from the Scottish Agricultural Census: June 2025*.
- Scottish Government, *Domestic Energy Performance Certificates*, data.gov.scot, current certificates Q4 2016 to Q3 2026. Non-address fields only, under the Open Government Licence v3.0; addresses are not used or stored.
- Scottish Government, *Scottish House Condition Survey: Local Authority Analysis 2022-2024*.
- Scottish Government, *Scottish Vacant and Derelict Land Survey 2025*.
- Office for National Statistics, *Local Authority Districts (December 2024) Boundaries UK BUC*. Source: Office for National Statistics licensed under the Open Government Licence v.3.0. Contains OS data © Crown copyright and database right 2024.
- Scottish Government, *Government Expenditure and Revenue Scotland 2025-26*.
- Crown Estate Scotland, *Annual Report and Accounts to 31 March 2025* (cited).
- Scottish Government, *Fiscal framework outturn report: 2026*, and *Scottish Budget 2025 to 2026: Scottish Government borrowing*.
- Scottish Government, *Information relating to ScotWind option fees: FOI release* (202600514906), and *Scottish Budget 2025-26*, Annex A.
- Strutt & Parker, *Scottish Farmland Market Review*, February 2026 (published prices, cited).
- Scottish Land Commission, *Rural Land Market Data Report 2025* (cited).
- City of Edinburgh Council, *Cost of works* (BCIS-based rates, cited).
- Council land areas from ONS Standard Area Measurements as listed on Wikipedia, to be replaced with the ONS file directly.
