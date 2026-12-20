# How land value and land value tax revenue are estimated

*Version 0.3 (beta), December 2026. Council-area level only.*

This page explains, in plain English, how the map's numbers are produced, where every input comes from, and how far they can be trusted.

## In brief

- **What is taxed.** A land value tax, as proposed by Henry George, charges the yearly rent a site could earn if it were bare, with no buildings on it. This page calls that **land rent**.
- **Why it has to be estimated.** Scotland has no official valuation of land on its own, so the site estimates it from open data, council by council.
- **Homes.** Take the average house price and subtract what it would cost to rebuild the house, allowing for its age. What's left is the land. Real floor areas from 1.3 million energy performance certificates set the size of homes.
- **Shops, offices and other business property.** Take a share of the official rent used for business rates.
- **Farmland, other rural land, and vacant and derelict sites in towns.** Use published land prices per acre, a cautious value for bare rural land, and a discounted housing land value.
- **Turning it into a yearly figure.** Land values are turned into a yearly land rent and added up for each of the 32 councils.
- **Ranges.** Every step needs judgement, so the site gives a cautious, central and generous estimate.

## Words used on this page

- **Land value tax (LVT):** a yearly tax on the value of land alone, not the buildings on it. It is also called a site value tax or site value rating. It is most associated with the economist Henry George, whose ideas are known as Georgism. In [*Progress and Poverty*](#src-george) (1879) he argued that it could replace all other taxes, which became known as the 'single tax'.
- **Land rent:** the yearly rent a site could earn if it were bare. This is what a land value tax charges.
- **Land value:** what the bare site would sell for. Land rent is roughly land value times a yield.
- **Yield:** a year's rent as a share of the sale price. A 4% yield means a site worth £100,000 rents for £4,000 a year.
- **Residual method:** working out land value as the property price minus the value of the building on it.
- **Depreciation:** how much less an existing building is worth than a brand new one.
- **Rateable value:** the yearly rent the assessors estimate for a business property. Business rates (officially non-domestic rates) are charged on it.
- **Priced in (capitalised):** a tax is priced in when buyers pay less for a property, or tenants less rent, because of the tax.
- **Knock-on effects:** changes to land rent and to other taxes that follow from bringing in a land value tax.
- **Devolved and reserved:** devolved taxes and spending are run by Holyrood (the Scottish Parliament and Government) and councils; reserved ones by Westminster (the UK Parliament and Government).
- **Fiscal Framework:** the agreement between the UK and Scottish governments that sets how Holyrood is funded and how much it can borrow.
- **LBTT:** Land and Buildings Transaction Tax, Scotland's tax on buying property (the equivalent of stamp duty in England).
- **Council Tax Reduction:** the means-tested scheme that cuts council tax bills for people on low incomes.
- **GERS:** [*Government Expenditure and Revenue Scotland*](#src-gers), the Scottish Government's yearly estimate of public spending and revenue for Scotland.
- **Geographical share:** counting North Sea oil and gas revenue by where the fields are, so Scotland gets the revenue from fields in Scottish waters rather than a population share.
- **Deficit:** spending minus revenue in a year. GERS calls it the net fiscal balance and shows it as a negative number. **GDP** is the size of the economy, used to compare deficits between countries.
- **Cautious, central, generous:** the low, middle and high estimates of land values.

## Headline results (central estimate, with range)

| | Cautious | Central | Generous |
|---|---|---|---|
| Land value tax needed each year to replace council tax and business rates (£6.5bn), after knock-on effects | More than all land rent: £0.3bn short at 100% | £6.7bn | £6.5bn |
| That as a share of land rent once both taxes are scrapped | Over 100% | 52% | 33% |
| Annual rental value of taxable land today | £5.6bn | £10.4bn | £16.1bn |
| Annual rental value of taxable land once council tax and business rates are scrapped | £6.9bn | £13.1bn | £20.0bn |
| Capital value of all land in Scotland | £169bn | £286bn | £405bn |

Council tax billed in 2025-26 was £3.39bn ([*Council Tax Collection Statistics 2025-26*](#src-ct-collection)) and business rates bills after reliefs came to £3.08bn ([*Non-domestic rates income statistics*](#src-ndr-income)). On the central estimate, a land value tax raising £6.7bn a year would replace both, after the knock-on effects described below. That is about half of Scotland's land rent once the two taxes are gone. On the cautious estimate, even collecting all land rent would fall about £0.3bn short.

Figures per person use [mid-2025 population estimates](#src-nrs-pop), and the map uses [ONS council boundaries](#src-boundaries).

"Taxable" land leaves out land under council-owned homes, because a tax councils paid on their own housing would be the public sector paying itself (see [Knock-on effects](#knock-on-effects)).

## Policy settings on the map

These settings control the headline figures, the map and the council table.

- **Share of land rent collected:** 0 to 100%. 100% means the tax takes all of the land's yearly rent, the full Georgist idea. Georgists agree the share should be high but differ on how high. Henry George said he would like to take the entire rent ([George, 1889](#src-george-1889)), and some of his followers insisted on 100%. Others suggest leaving a margin: Lars Doucet, for example, suggests about 85% ([Doucet, 2021](#src-doucet)). There is no single agreed figure. The site starts at 90%. That leaves a margin for errors in valuing land, which matters because no official land valuation exists yet, and it keeps a small selling price for land, so it can still be bought and sold and sales still show what it is worth. The headline figures give the share that exactly replaces the selected taxes (52% on the central estimate with both taxes replaced).
- **Valuation assumptions:** cautious, central or generous. Cautious uses low land values throughout, generous high ones.
- **Tax-free land value per home:** each taxable home's first slice of land value, up to this amount, is not taxed. It uses the council's average land value per home.
- **Exempt farmland and rural land:** removes [Steps 3](#step-3-farmland) and [4](#step-4-other-rural-land) from the tax base. Vacant and derelict land in towns stays in.
- **Taxes replaced:** council tax, business rates, or both.

## Why annual rental value, not capital value

Georgist land value tax is a charge on land rent. When a land value tax is introduced, the selling price of land falls, because buyers pay less for land that carries a tax, while the rent a site could earn does not. So the tax base is the annual rent, not the selling price.

For homes, though, this site has no direct measure of land rent. It works out land values from today's house prices and turns them into rent with an assumed yield ([Step 1](#step-1-homes-residual-valuation)). The rent estimate therefore inherits any error in prices, building costs and the yield. The yield matters a lot: on the central estimate, a 3% yield instead of 4% would raise the share needed from 52% to 62%, and a 5% yield would lower it to 44%. The map can also show land values as sale prices, because they are easier to picture.

## Step 1: Homes (residual valuation)

For each council area:

1. **Average house price.** [UK House Price Index](#src-ukhpi), December 2025, from HM Land Registry, Registers of Scotland and the Office for National Statistics (ONS).
2. **Building value per home** = (share of houses × house floor area × house rebuild cost + share of flats × flat floor area × flat rebuild cost) × (1 − depreciation).
   - **Floor areas come from energy performance certificates (EPCs).** The Scottish Government [publishes every current domestic EPC](#src-epc) (Q4 2016 to Q3 2026, about 1.5 million homes). The model takes the latest certificate for each home and works out, for each council, the average floor area of houses (including bungalows) and of flats (including maisonettes). 1.32 million certificates are used, about 48% of Scotland's homes. Floor areas below 15 m² or above 1,000 m² are dropped as likely errors, and 12% of certificates have no council recorded and are left out.
   - **The mix of flats and houses comes from the Scottish House Condition Survey** [2022-2024 local authority tables](#src-shcs) (Table 4), not from the EPCs. Flats are sold and let more often, so they are over-represented among EPCs: 64% of Aberdeen's certificates are for flats, against 42% of its homes. Using the survey's mix corrects this. The survey samples about 250 homes per council, so each council's flat share is uncertain by a few percentage points.
   - The result is an average floor area per home for each council, from 77 m² in Glasgow to 111 m² in Aberdeenshire and Orkney (92 m² across Scotland). The three estimates multiply it by 1.05 / 1.00 / 0.95 (cautious / central / generous), to allow for the gap between EPC floor area and the gross internal area that build costs are quoted on (all floor space inside the outer walls, including internal walls and stairs), and for homes with EPCs differing in size from those without.
   - Rebuild cost, houses: £1,900 / £1,750 / £1,600 per m². Flats: £2,300 / £2,100 / £1,900 per m². New-build costs from BCIS (the Building Cost Information Service of the Royal Institution of Chartered Surveyors) for Q2 2025 to Q1 2026 are £1,475 to £1,699 per m² for estate housing and £1,742 to £2,092 for flats (City of Edinburgh Council, [*Cost of works*](#src-cec-cost)), plus roughly 10 to 15% for fees and external works.
   - Depreciation of the existing stock: 20% / 30% / 40% (cautious / central / generous). Most Scottish homes were built before 1982 ([Scottish House Condition Survey](#src-shcs)). This is still one figure for all of Scotland (see [What would make this more accurate](#what-would-make-this-more-accurate)).
3. **Land value per home** = house price − building value, but never less than 5% / 10% / 15% of the price (cautious / central / generous). That floor reflects that every plot has some value, even where homes sell for less than it would cost to build them.
4. **Total residential land value** = land value per home × number of dwellings ([National Records of Scotland, 2025](#src-nrs-dwellings)).
5. **Annual land rent** = land value × a net rental yield of 3.5% / 4% / 4.5% (cautious / central / generous). The average advertised rent for a two-bedroom home in Scotland was £921 a month in 2025 ([*Private Sector Rent Statistics*](#src-rents)), about £11,000 a year, or 5.6% of the average house price ([UK House Price Index](#src-ukhpi)). Two-bedroom homes usually cost less than the average home, so their gross yield is likely higher, roughly 6 to 7%. Taking off running costs of a quarter to a third of the rent, which is the model's own judgement, gives about 4 to 5% net for a whole property. A land yield could be lower, because land does not wear out and its rent tends to grow. The cautious estimate uses the lower yield, because for a given price it gives a lower rent.

On the central estimate this gives an average land share of house prices of about 40% across Scotland, ranging from around 10% in Inverclyde and Na h-Eileanan Siar (the Western Isles) to around 60% in Edinburgh and Midlothian. That pattern is what land economics predicts: building costs are similar everywhere, so price differences between places are mostly differences in land value.

The floor matters in the cautious case: there, 9 of the 32 councils (Aberdeen, Dundee, Dumfries and Galloway, East and North Ayrshire, Inverclyde, Na h-Eileanan Siar, the Borders and West Dunbartonshire) have land values set by the 5% floor rather than by the data. In the central case, Inverclyde and Na h-Eileanan Siar do.

## Step 2: Non-domestic property

Rateable value is the assessors' estimate of a property's annual rent. The model uses the total rateable value for each council after the 2026 revaluation (Scottish Government, [*Non-domestic rates revaluation 2026 statistics*](#src-ndr-reval), Table 2.1).

- **Land share of rent:** 20% / 30% / 40%. This is the least evidenced assumption in the model. The share is much higher in city centres than on industrial estates, and a later version should vary it by property type and location.
- £962m of rateable value for designated utilities (networks such as electricity, gas, water and rail, valued nationally) is not assigned to any council and is left out. This makes the estimate more cautious.
- About a fifth of business rates bills ([revaluation 2026 additional tables](#src-ndr-reval)) come from publicly funded property such as schools, hospitals and police stations, or from price-regulated property such as Scottish Water's. Its land is in the base, because it would pay the tax just as it pays business rates now. On the central estimate that is about £0.4bn of land rent. Both today's rates and a land value tax on this property are largely public money moving between public bodies.
- Capital values for display use a yield of 6.5% / 6% / 5.5%.

Some councils contain very large individual properties, which makes their non-domestic base unusually large for their size.

## Step 3: Farmland

- **Areas:** [June Agricultural Census 2025](#src-agcensus) (Scottish Government), Table 16, for 14 agricultural sub-regions: crops, fallow and short-term grass ('arable'), permanent grassland ('pasture'), and rough and common grazing.
- **Sharing out between councils:** sub-regions cover several councils (for example Clyde Valley covers eight), so each sub-region's farmland is shared out in proportion to each council's rural area. Rural area is the council's [land area](#src-land-area) minus 0.06 hectares of settled land per dwelling. The 0.06 is the model's own assumption: across Scotland's 2.76 million dwellings it comes to 2.1% of the land area, close to the 2.3% covered by towns and villages ([National Records of Scotland, 2022](#src-nrs-settlements)).
- **Prices:** Strutt & Parker, [*Scottish Farmland Market Review*](#src-strutt), February 2026. Arable and pasture prices per acre by region. These are agents' opinions of bare land values, excluding houses and buildings. The central estimate uses the average. The quartiles (the prices a quarter and three-quarters of the way up the range) show how much individual farms differ, not how uncertain the regional average is, so the cautious and generous estimates go halfway from the average to the bottom and top quartiles.
- **Hill and rough grazing:** £500 / £1,250 / £2,500 per hectare. No published average exists, and agents describe these values as very location-specific ([Strutt & Parker, 2026](#src-strutt)).
- **Annual rent:** 1% / 1.5% / 2% of capital value. Farmland sells for far more than its farming rent justifies, partly because of tax advantages and non-farming demand, so a low yield is appropriate.

## Step 4: Other rural land

Woodland, moorland and other land outside agricultural holdings is valued at £1,000 / £2,500 / £5,000 per hectare of bare land, with the same 1% / 1.5% / 2% yield. Trees are an improvement, like a building, so they are excluded. For comparison, the Scottish Land Commission's [*Rural Land Market Data Report 2025*](#src-slc-rlmdr) gives a 2024 median forestry sale price, with trees, of £10,345 per hectare.

## Step 5: Vacant and derelict land in towns

The [*Scottish Vacant and Derelict Land Survey 2025*](#src-svdls) (Scottish Government, September 2026) records 8,591 hectares of derelict and urban vacant land. Most of it pays no council tax or business rates, so [Steps 1](#step-1-homes-residual-valuation) and [2](#step-2-non-domestic-property) miss it, but a land value tax would apply to it.

- **Area:** urban vacant land (Table 2) plus derelict land within settlements (Table 7) for each council: 4,972 hectares in all, with the most in North Lanarkshire (854 ha), Glasgow (741 ha) and Dumfries and Galloway (539 ha). Derelict land in the countryside, such as former opencast coal sites, is already counted as other rural land in [Step 4](#step-4-other-rural-land). The 7 hectares in Loch Lomond and the Trossachs National Park are added to Stirling.
- **Value:** what the land would be worth as housing land (the council's land value per home from [Step 1](#step-1-homes-residual-valuation) × 30 homes per hectare), times 15% / 30% / 45%. The discount reflects clearing and decontamination costs and the fact that much of it will not be built on soon: of the land with known potential, 21% is developable within 5 years, 35% in 5 to 10 years, 30% is undetermined and 13% is uneconomic to develop (Table 16).
- **Annual rent:** the residential yield of 3.5% / 4% / 4.5%.
- Four councils (Clackmannanshire, Falkirk, Inverclyde and West Lothian) did not send a 2025 return, and Orkney's figures date from 2022. The survey carries their earlier figures forward.

This adds about £0.1bn a year to Scotland's land rent on the central estimate, under 1% of the total. The share is small for two reasons. There is not much of this land: about 5,000 hectares, or under 3% of the 180,000 hectares covered by towns and villages ([National Records of Scotland, 2022](#src-nrs-settlements)). And most of it is where land is cheap. Glasgow and North Lanarkshire have about 1,600 hectares between them, while Edinburgh, where land is worth most, has 102.

A small share of the revenue doesn't mean a small effect. A land value tax works site by site: an owner who leaves a site idle pays the same as one who builds on it. But the tax follows the value, and much derelict land is worth little because it costs so much to clear. So the tax pushes hardest on valuable land that is underused, and least on old industrial sites that cost more to reclaim than they would be worth (see [Beyond the revenue](#beyond-the-revenue)).

## Step 6: Existing taxes it could replace

- **Council tax, 2025-26.** For each council: chargeable dwellings in each band (September 2025) × that council's charge for each band ([*Council Tax datasets*](#src-ct-datasets)). This gives a gross figure before discounts and Council Tax Reduction. The model then scales every council by the same factor (0.82) so that the Scotland total matches the £3.39bn net amount actually billed ([*Council Tax Collection Statistics 2025-26*](#src-ct-collection)). Councils with more single-person discounts or reductions will be slightly overstated, and others understated.
- **Business rates (non-domestic rates), 2025-26.** The contributable amount for each council, which is the total of rates bills less reliefs ([*Non-domestic rates income statistics*](#src-ndr-income), Table 2). Non-domestic rates are pooled and redistributed nationally, so a council-level comparison shows where the tax base sits, not what each council keeps. Rates on the designated utilities (national electricity, gas, rail, water and telecoms networks, £454m of bills, [*Non-domestic rates income statistics*](#src-ndr-income)) are paid to one council for each assessor area (Scotland is split into areas, each with an assessor who values property for rates), mainly South Lanarkshire and West Dunbartonshire, but their land is not in any council's base ([Step 2](#step-2-non-domestic-property)). The council map, table and details therefore leave these rates out of each council's taxes replaced, and the Scotland totals add them back. Otherwise South Lanarkshire and West Dunbartonshire would look like the biggest losers only because they collect rates for national networks.

## How Scotland taxes land and property today

Scotland has three main taxes on land and property, all devolved. In 2025-26 they raised £7.5bn, about 9% of all taxes raised in Scotland ([GERS](#src-gers), which counts council tax and business rates slightly differently from the bills used in [Step 6](#step-6-existing-taxes-it-could-replace)).

- **Council tax (£3.3bn)** is charged on homes. Each home is in one of eight bands, A to H, set by what it was estimated to be worth on 1 April 1991. Each council sets the charge for Band D, and the other bands pay fixed fractions or multiples of it. Whoever lives in the home pays it, owner or tenant, with a 25% discount for people living alone and means-tested Council Tax Reduction. No home has been revalued since the tax began in 1993.
- **Non-domestic rates, or business rates (£3.2bn),** are charged on shops, offices, factories, hotels, public buildings and other property that isn't a home. Independent assessors set each property's rateable value, an estimate of its yearly rent, and revalue every three years. The latest revaluation took effect on 1 April 2026. Holyrood sets one rate for all of Scotland: in 2026-27, 48.1p for each £1 of rateable value, 53.5p above £51,000 and 54.8p above £100,000 ([Scottish Government, *Non-domestic rates*](#src-ndr-policy)). Councils collect it, but the money is pooled and shared out nationally. Reliefs are large: under the Small Business Bonus Scheme, the smallest properties pay nothing.
- **Land and Buildings Transaction Tax (£1.0bn)** is charged when property is bought. For homes it runs from 0% to 12% of the price, in bands, plus an 8% supplement on the whole price of second homes and buy-to-let purchases ([Scottish Government, *Land and Buildings Transaction Tax*](#src-lbtt)).

**Business rates are the closest to a land value tax.** They already tax a yearly rental value, set by a public valuation that is kept up to date: the same kind of base as a land value tax, except that it includes buildings. Council tax uses capital values that are 35 years old and grouped in broad bands. Neither values land on its own.

**Most land pays no yearly tax at all.** Agricultural land and buildings are exempt from rates, and most woodland is not on the valuation roll either, so about 90% of Scotland's land area is on no valuation roll ([Land Reform Review Group, 2014](#src-lrrg); [Scottish Land Commission, 2026](#src-slc-route)). Most vacant and derelict land in towns pays neither tax ([Step 5](#step-5-vacant-and-derelict-land-in-towns)). Empty homes are now treated very differently: since April 2026 councils can charge second homes and homes empty for more than a year more than double the normal council tax ([SPICe, 2026](#src-empty-homes)). Vacant land has no such charge.

**The first current values are coming, for the most valuable homes only.** The Scottish Government plans two new council tax bands from April 2028: Band I for homes worth £1m to £2m and Band J for homes worth over £2m, at 1 April 2026 values. The assessors will revalue only homes thought to be worth over £1m, fewer than 1% of homes, and on the rates the government has suggested the new bands would raise only £12m to £16m a year ([*Council Tax High-Value Property Bands: consultation*](#src-ct-high-value), 2026). The change needs an Act of the Scottish Parliament.

## Knock-on effects

A land value tax changes the rest of the tax system in two ways, and the site includes both by default. Each has cautious, central and generous values in `pipeline/assumptions.json`.

**1. Land rent rises when council tax and business rates go, where rents are set in a market.** Today's house prices and rateable values are measured with council tax and business rates in place, and both taxes are largely priced in: buyers pay less for a home with a higher council tax bill, and business tenants pay less rent where rates are higher. Scrap them and the same land can command more rent. The site adds back 30% / 60% / 90% of council tax and 25% / 50% / 75% of business rates as extra land rent (cautious / central / generous), in proportion to how much of each tax is replaced. It does this only where a market rent could actually rise:

- **Homes:** owner-occupied and privately rented homes only. Council and housing association rents are set by policy, so scrapping council tax would leave their tenants better off rather than raise rents. Tenure by council comes from the Scottish Government's [*Housing statistics: stock by tenure*](#src-tenure) (2025): 11.9% of homes are council-owned and 11.3% belong to housing associations.
- **Business property:** not property with no market rent or with regulated prices. Using each council's business rates bills by type of property ([*Non-domestic rates revaluation 2026 statistics*](#src-ndr-reval), additional tables, Table B.1), the site leaves out education, health and public service property (schools, universities, hospitals, clinics, police and fire stations, courts, prisons, military sites, libraries and council halls), plus Scottish Water and railway property. Across Scotland that is about a fifth of rates bills.
- **Utility networks:** rates on the designated utilities (£454m of bills in 2025-26) are left out of the uplift. These are paid to one council for each assessor area, mainly South Lanarkshire (£279m) and West Dunbartonshire (£57m), and the site infers which council from the gap between each council's rates income and its own rateable value. Network utilities are price-regulated, and their regulators treat rates as a cost passed on to customers, so scrapping them would lower bills, not raise land rents.

The evidence:

- **Council tax.** Studies abroad often find property taxes priced in almost pound for pound ([Oates, 1969](#src-oates-1969); [Palmon and Smith, 1998](#src-palmon-smith); [Høj, Jørgensen and Schou, 2018](#src-hoj)), and housing supply in the UK responds little to prices ([Drayton, Levell and Sturrock, 2024](#src-drayton)), which makes this more likely. The Scottish Government's [*Revaluation and reform of council tax in Scotland: design considerations and potential impacts*](#src-ct-reform) (2025) summarises this evidence in section 5 and assumes full capitalisation. The central 60% is lower because these studies measure how differences in tax between places show up in prices. Scrapping the tax everywhere is a bigger change, so 60% is a judgement.
- **Business rates.** [Bond, Denny, Hall and McCluskey (1996)](#src-bond) found that a £1 change in rates was followed by a 45p to 85p opposite change in rents within two years, for institutionally owned commercial property in 1987 to 1992. Studies of Small Business Rate Relief find 15p to 32p for small properties (summarised in [Lockwood and Tam, 2026](#src-lockwood)). The Mirrlees Review ([*Tax by Design*](#src-mirrlees), 2011, chapter 16) expects most of the burden to fall on owners in the long run. A study for the British Property Federation ([Regeneris, 2016](#src-regeneris)) put it at about 75%. The central 50% sits at the lower end of the Bond range because small properties pass through less and the evidence is about changes in rates, not abolition. It also keeps the share of business rent that is land, before rates, at about 39% on the central estimate, close to the top of the 20% to 40% range in [Step 2](#step-2-non-domestic-property). A 75% rate would push it to about 47%.

On the central estimate this adds £2.6bn a year of land rent when both taxes are replaced: £1.6bn from council tax and £1.1bn from business rates (£1.3bn cautious, £4.0bn generous).

**Income tax and National Insurance, in the tax swap.** When the tax swap cuts taxes on earnings (Scottish income tax, and in the Independent Scotland view National Insurance), tenants and buyers have more take-home pay, and they bid part of it into rents and house prices where homes are slow to be built. The site adds 5% / 10% / 20% of each £1 cut as extra land rent (cautious / central / generous), on homes let at market rents or owner-occupied only, shared between councils by their land rent. This is a long-run effect: rents adjust as leases end and homes change hands. The evidence, and why the share is far below council tax's:

- Housing supply in the UK responds little to prices ([Drayton, Levell and Sturrock, 2024](#src-drayton)), so extra spending on housing mostly raises rents rather than adding homes. But households spend roughly a fifth to a third of their income on housing, so most of a tax cut is spent on other things.
- Comparing homes on either side of Swiss municipal borders, rents are about 0.3% higher for each 1% less income tax paid, much of it because people move to the low-tax side ([Basten, von Ehrlich and Lassmann, 2017](#src-basten)). A Scotland-wide cut would draw far fewer people from the rest of the UK than a move to the next town, so less of it would be priced in.
- UK housing benefit shows that rents respond only partly to what tenants can pay. Landlords bore 60% to 67% of 1990s cuts aimed at new claimants ([Gibbons and Manning, 2006](#src-gibbons)), but only about 10% of the much wider 2011-12 cuts ([Brewer, Browne, Emmerson, Hood and Joyce, 2019](#src-brewer)).
- In a tax swap the money comes from landowners, including owner-occupiers, who then have less to spend on housing. That offsets part of the extra bidding by tenants.

The 10% central share is a judgement from this evidence, not a measured figure. Cutting Scottish income tax by 10% (£2.0bn) adds about £0.2bn a year of land rent on the central estimate; cutting all of it adds about £2.0bn. For a typical private tenant, the rent rise works out at roughly a third of their own saving, because rents follow what everyone in the area gains and renters spend more of their income on housing than the average household. Social rents would not rise. Higher private rents are a cost to tenants as well as a gain to the tax. Housing support for private rent has been [frozen since 2024](#src-lha), so for now the cost falls on tenants. When it is uprated, part of the rise would come back as public spending, which the site doesn't count.

**Council housing.** Land under council-owned homes is left out of the land value tax base. A tax councils paid on their own housing would be the public sector paying itself, and it would have to come out of council rents or grants. On the central estimate that land would otherwise add £0.9bn a year of land rent. Housing association land stays in the base, because housing associations are independent landlords, but the tax would put pressure on their rents. Both are valued at the council's average land value per home, which probably overstates them, because social housing is more often in lower-value areas.

Public buildings such as schools and hospitals stay in the base (about £0.4bn of land rent on the central estimate). They pay business rates today, so replacing those rates with a land value tax swaps one transfer between public bodies for another.

**2. Other taxes on land shrink.** Some land rent is already taxed today, and those taxes fall as a land value tax takes more of the rent:

- **Income tax on private landlords.** Landlords deduct the land value tax from their rental profits. 13.4% of homes are rented privately ([*Stock by tenure 2025*](#src-tenure), by council); owner-occupied and social homes pay no tax on their land rent today. The lost tax is 35% / 30% / 25% of the land value tax on privately rented homes, less the tax on the higher rents landlords receive once council tax goes. As a check, HM Revenue and Customs' [*Property rental income statistics*](#src-hmrc-rental) put Scotland at 5% of £59bn of unincorporated property income (about £3bn).
- **Corporation tax and business income tax.** Businesses deduct the land value tax from profits, less the business rates it replaces, which were already deductible. 80% / 70% / 60% of non-domestic, farm and other land is assumed to belong to taxpaying businesses rather than public bodies and charities, taxed at 25% / 22% / 19%.
- **LBTT, capital gains tax and inheritance tax.** These are charged on prices, and the land part of prices falls as the land value tax is priced in: land prices change by (1 − share collected) × (1 + the rise in land rent from part 1). The land part is the model's land share of house prices for LBTT and, with 40% / 33% / 25% of estates held as property, for inheritance tax; 35% / 25% / 15% of capital gains tax is assumed to come from land. [GERS 2025-26](#src-gers) amounts are used and shared between councils by land value.

On the central estimate, at the 52% needed to replace council tax and business rates, other taxes on land raise about £0.3bn less, almost all of it devolved: Scottish income tax on landlords and LBTT. At 100% they raise about £1.2bn less.

Income tax on landlords and LBTT are devolved. Corporation tax, capital gains tax and inheritance tax go to Westminster. The map and council table count both, as GERS does for revenue raised in Scotland. In the tax swap's "What Holyrood could do now" view, only the devolved changes count against Holyrood's budget, and the change in UK taxes is shown separately. Income tax paid by unincorporated businesses (sole traders and partnerships) is treated as UK tax here; for Scottish taxpayers it is partly devolved, but the amount is small.

The headline figures, the map, the council table and details, and the tax swap all include both effects. In the tax swap, part 1 scales with how much of council tax, business rates and taxes on earnings is cut, and part 2 leaves out any tax that is already cut. The optional land rent uplift below then applies only to the other taxes cut, or replaces the share for taxes on earnings, so nothing is counted twice.

## Swapping other taxes for a land value tax

The 'Swap other taxes for a land value tax' section works at Scotland level. You choose which taxes to cut, and it works out the land value tax needed to keep revenue unchanged, as pounds and as a share of Scotland's annual land rent ([Steps 1 to 5](#step-1-homes-residual-valuation), after any allowance or exemption). Above 100%, land rent on those assumptions cannot replace the cuts, and the shortfall is shown. It uses the map's valuation, allowance and exemption settings, but not its share of land rent or taxes replaced. It uses [*Government Expenditure and Revenue Scotland 2025-26*](#src-gers) (GERS, Scottish Government, August 2026), which estimates all public sector revenue raised in Scotland: £98.3bn including a geographical share of North Sea revenue, of which £81.6bn is taxes.

- **What Holyrood could do now** offers sliders for the five taxes the Scottish Parliament controls: Scottish income tax on earnings and pensions (£20.3bn of liabilities), council tax (£3.3bn), non-domestic rates (£3.2bn), Land and Buildings Transaction Tax (£1.0bn) and Scottish Landfill Tax (£0.06bn). Together these are about 28% of revenue raised in Scotland ([GERS](#src-gers)). Knock-on changes to UK taxes are shown but don't count against Holyrood's revenue.
- **Independent Scotland** adds every UK tax that GERS attributes to Scotland, such as VAT (£16.3bn) and National Insurance (£15.2bn), as if Scotland set all of its own taxes. Today these are set at Westminster, so this view is a what-if: the full Georgist idea of replacing taxes on work, trade and buildings with a tax on land. It uses today's taxes, so it is not a forecast of an independent Scotland's budget, which would depend on choices such as defence, pensions and how much UK debt Scotland took on (see [Public spending context](#public-spending-context)).
- North Sea revenue, non-tax revenue and the VAT refunds accounting item are kept as they are.

Revenue adds up as follows: £27.8bn of devolved taxes, £51.0bn of UK taxes and the £2.7bn VAT refunds item (an accounting entry for VAT refunded to public bodies) make the £81.6bn of taxes. North Sea revenue adds £3.2bn and non-tax revenue £13.6bn, for £98.3bn in all. Non-tax revenue is mostly the gross operating surplus (broadly, income from sales minus running costs) of public bodies and public corporations such as Scottish Water (£9.8bn), plus interest and dividends (£3.5bn) ([GERS](#src-gers)).

[GERS](#src-gers) measures council tax and non-domestic rates on a slightly different accounting basis from the council-level figures used in the map (£3.30bn and £3.18bn, against £3.39bn billed and £3.08bn contributable). The tax swap uses the council-level figures for these two taxes, so its amounts match the headline and the map, which need figures for each council and GERS does not give them. The £14m difference is booked with the VAT refunds as an accounting entry, so total revenue stays at the GERS figure.

### Why the gap isn't fixed

When a swap needs more than all of Scotland's land rent, the gap compares two 2025-26 figures: today's land rent and what today's taxes raise. Policy can move both.

- **Spending sets how much is needed.** Public spending for Scotland is about 53% of GDP (£123.6bn, [GERS](#src-gers)). Land rent is about 6 to 7%. In the 1880s, when Henry George was writing, UK government spending was about 6 to 8% of GDP ([IMF, *Public Finances in Modern History*](#src-imf-pfmh)).
- **Land rent moves with policy, in both directions.** Transport, schools and other local services raise it. In simple models, land rent equals spending on such services (the Henry George theorem, [Arnott and Stiglitz, 1979](#src-arnott-stiglitz)), so cutting them would lower it too. Pensions and benefits, the biggest item at £36.5bn, add little to land rent. Tight planning makes house prices rise faster as incomes grow ([Hilber and Vermeulen, 2016](#src-hilber-vermeulen)). That adds to land rent, but it also raises the cost of living, so freeing up planning could lower both land rent and some of what public spending has to cover. Cutting other taxes raises it (see [Knock-on effects](#knock-on-effects)).
- **Holyrood's taxes also depend on its funding deal.** How much they must raise is set by the Fiscal Framework and the block grant, as well as by devolved spending.
- **It still has a narrower base.** A land value tax falls only on land rent, which is much smaller than wages or spending. At anything like today's spending, it could not replace every tax.

### Rent Scotland already collects

Some public revenue already works like a charge on land or natural resources. None of it is a land value tax, and it is kept as it is in the swap:

- **North Sea oil and gas revenue**, £3.2bn in 2025-26 on a geographical share ([GERS](#src-gers)). These are taxes on extracting a natural resource, so economists treat them as resource rent. A geographical share means roughly the revenue from oil and gas fields in Scottish waters. It varies widely from year to year with oil and gas prices, so it is an uncertain base for any budget.
- **Crown Estate Scotland** manages the seabed out to 12 nautical miles, most of the foreshore and four rural estates, and leases them out. Its net revenue profit was about £131m in 2024-25 ([*Crown Estate Scotland Annual Report and Accounts to 31 March 2025*](#src-crown-estate)), and it is paid to the Scottish Government.
- **ScotWind**, Crown Estate Scotland's 2022 auction of seabed areas for offshore wind, raised £755m in one-off option fees. The Scottish Government is spending them over several years (Scottish Government, [FOI release 202600514906](#src-scotwind-foi), and [*Scottish Budget 2025-26*](#src-budget-2526), Annex A).

### The deficit in the Independent Scotland view

In the Independent Scotland view, a second slider asks the land value tax to close part of today's deficit as well as replace any taxes cut. The deficit is [GERS](#src-gers)'s net fiscal balance for 2025-26: spending of £123.6bn against revenue of £98.3bn, a gap of £25.3bn, or 10.9% of Scottish GDP. Closing 50% of it, for example, adds £12.6bn to what the land value tax must raise. The result shows the deficit left afterwards in pounds and as a share of GDP.

Points to bear in mind:

- **Zero is not the only sensible aim.** Most countries borrow every year. What matters for a country's finances is whether its debt grows faster than its economy over time. For comparison, the UK as a whole runs a deficit of 4.2% of GDP in 2025-26 ([GERS](#src-gers)), and EU rules ask members to keep theirs below 3% ([Treaty on the Functioning of the European Union, Article 126](#src-tfeu)).
- **Part of the deficit is interest.** [GERS](#src-gers)'s spending includes £11.3bn of interest on debt (Scotland's population share of UK debt interest). Take that out and the rest, about £14.1bn, is the gap between revenue and spending on services and benefits, which economists call the primary deficit. Interest is paid on the debt built up over the years, not on one year's deficit, but each year's deficit adds to that debt, so borrowing now raises interest bills later. The bill grows as a share of the economy when debt grows faster than the economy does.
- **The deficit depends on choices an independent Scotland would make.** GERS gives Scotland a population share of UK debt interest (£11.3bn of the £123.6bn) and of reserved spending such as defence. An independent Scotland would negotiate its share of UK debt and set its own defence and other budgets, so its starting deficit could be larger or smaller than GERS shows.
- **Borrowing costs depend on the currency.** A country that borrows in its own currency, with its own central bank, usually borrows more cheaply and with less risk than one using another country's currency. Which currency an independent Scotland would use is one of the big open questions, and it affects how large a deficit would be safe.
- **A bigger land value tax has other effects.** Collecting a larger share of land rent lowers land prices further, which reduces other taxes on land (counted in the knock-on effects) and the value of land as security for loans. The site doesn't estimate any effect on economic growth.
- **GERS itself is disputed** (see [Public spending context](#public-spending-context) below), so treat the deficit figure as a starting point, not a forecast.

## Optional land rent uplift

Georgists argue that taxes on wages, trade and buildings are ultimately borne partly by landowners: a business or household can only pay so much for a location, so the more they pay in other taxes, the less they can pay in rent. Remove those taxes and competition for good locations pushes land rents up. Some Georgist writers take this to its limit as 'all taxes come out of rent' (for example [Gaffney, 2009](#src-gaffney)), which would mean cutting £1 of other taxes adds £1 to land rent.

Supporters also expect growth to raise land rents. Taxes on work, trade and buildings hold back activity, and a land value tax doesn't, so replacing them should grow the economy, and part of that growth would show up in land rent. The OECD (the Organisation for Economic Co-operation and Development) ranks recurring taxes on property as the least harmful to growth ([*Tax Policy Reform and Economic Growth*](#src-oecd), 2010). The site doesn't estimate this effect, which is hard to measure. More building on the same land would push the other way, lowering rents per home.

Mainstream evidence supports a partial version of the first argument for property taxes. Business rates in the UK are largely passed back to property owners through lower rents over time ([Bond, Denny, Hall and McCluskey, 1996](#src-bond); [Mirrlees Review, 2011](#src-mirrlees), chapter 16). For taxes on wages the evidence supports a smaller effect, which the site counts in the knock-on effects above. For taxes on spending and profits it is much less certain and is disputed.

The switch is off by default and clearly labelled on the site. It lets you choose what share of each £1 of tax cut becomes extra land rent (0 to 100%, 50% when switched on). The extra rent is added to the land rent available to tax. Higher land rents also mean higher rents for tenants. The site counts them only as revenue. Council tax and business rates are left out, because the knock-on effects above already cover them. For income tax and National Insurance, a setting above their knock-on share (10% on the central estimate) replaces it, so at 100% the switch shows the full 'all taxes come out of rent' case. Treat results with this switched on as an illustration of the Georgist argument, not a forecast.

## Public spending context

The 'Where the money goes' panel shows total managed expenditure for Scotland in 2025-26 from [GERS](#src-gers) (£123.6bn), by function and split between devolved spending (Scottish Government, councils and devolved public bodies, £75.1bn) and reserved spending by UK Government bodies (£48.5bn). With revenue of £98.3bn, including a geographical share of North Sea revenue, GERS estimates a net fiscal balance of −£25.3bn, or −10.9% of Scottish GDP, against −4.2% for the UK as a whole.

It is there for context only: a land value tax changes how money is raised, not how much is spent. The site doesn't model spending, so it has no spending sliders.

GERS is an official statistic, but it is contested. It describes Scotland's public finances as part of the UK: some reserved spending (such as defence and debt interest) and some revenue (such as corporation tax and North Sea revenue) are allocated to Scotland by population or modelled estimates rather than measured, and the figures say nothing directly about how finances would look under different constitutional arrangements. The site takes no position on that debate.

Some category names are simplified from GERS: "Pensions, benefits and social care" is GERS "Social protection", "Police, courts, prisons and fire services" is "Public order and safety", "Interest on debt" is "Public sector debt interest", and "Accounting adjustments (mostly wear and tear on public assets)" is "Accounting adjustments", which is mainly depreciation of public sector assets.

### Borrowing

The gap between spending and revenue (−£25.3bn in 2025-26, [GERS](#src-gers)) is a notional deficit. Scotland's share of public spending is funded through the UK, so in practice the gap is met by UK government borrowing.

The Scottish Government's own borrowing powers are tightly limited by the Fiscal Framework. Capital borrowing is capped at £491.2m in 2026-27, within a total limit of £3.27bn; since the 2023 Fiscal Framework review both limits rise each year with inflation. Resource borrowing (for day-to-day spending) is capped at £600m a year in 2023-24 prices (£628.9m in 2025-26), and can be used only for cash management or to cover shortfalls when tax and social security forecasts turn out wrong (Scottish Government, [*Fiscal framework outturn report: 2026*](#src-ff-outturn); [*Scottish Budget 2025 to 2026: Scottish Government borrowing*](#src-borrowing)). Holyrood therefore could not borrow to cover a shortfall from a tax swap, which makes the reliability of land value tax revenue as important as its size.

Georgists also point to land value capture: public investment such as new roads, railways and housing schemes raises the value of nearby land, and a land value tax recovers part of that rise. It is one way of paying for infrastructure instead of borrowing. The site doesn't model it.

## Beyond the revenue

The main page lists effects of a land value tax beyond replacing other taxes. How strong the evidence is varies:

- **It doesn't discourage building or improvement.** Well evidenced. Taxes on buildings, such as council tax and business rates, rise when a property is built or improved. A tax on land value does not, because the amount of land is fixed. The Mirrlees Review ([*Tax by Design*](#src-mirrlees), 2011, chapter 16) recommends replacing business rates with a land value tax for this reason. The OECD ranks recurring taxes on property as the least harmful to growth of the main taxes ([*Tax Policy Reform and Economic Growth*](#src-oecd), 2010), and a tax on land alone does better still.
- **Empty and derelict land comes into use.** The direction is widely accepted, but the size of the effect is uncertain. Holding land idle costs the same as using it, so owners have a reason to develop, let or sell. Today councils can charge empty homes more than double the normal council tax, but empty land in towns mostly pays nothing ([How Scotland taxes land and property today](#how-scotland-taxes-land-and-property-today)). Scotland has 8,591 hectares of derelict and urban vacant land ([*Scottish Vacant and Derelict Land Survey 2025*](#src-svdls)). Evidence from US cities that taxed land more heavily than buildings, such as Pittsburgh, suggests more building followed ([Oates and Schwab, 1997](#src-oates-schwab)), but other changes happened at the same time, so the effect is disputed. The push varies from site to site. In the 2025 survey, 13% of the land is rated uneconomic to develop and 30% has undetermined potential. 27% is publicly owned, where a tax would mostly move money between public bodies. Almost half the land in towns (48%) has been on the register since before 2001, and 26% of Scots live within 500 metres of a derelict site. The tax is likely to do more for valuable sites that are underused than for long-derelict land, which often needs public money to clean it up.
- **Land gets cheaper to buy.** Well established: see [Who pays](#who-pays-can-the-tax-be-passed-on), below. How much prices fall depends on the share of land rent collected. Buyers pay less up front and pay the tax instead. Today's owners take a one-off loss.
- **It uses today's values, unlike council tax.** Well evidenced. Council tax bands are still based on 1991 values. In Scotland a Band H home pays 882/240, or about 3.7 times, the charge for a Band A home, although Band H started at £212,000 and Band A ended at £27,000 in 1991 ([Scottish Government, 2025](#src-ct-reform)). The new Bands I and J planned for 2028 will use 2026 values, but only for homes worth over £1m ([How Scotland taxes land and property today](#how-scotland-taxes-land-and-property-today)). A land value tax would use current values for all land. How fair a switch is for people who own valuable land but have low incomes depends on deferral and relief schemes, which this site does not model.
- **It's hard to avoid.** Widely accepted. Land can't be moved or hidden, and almost all of Scotland's land is on a public register of who owns it: in April 2025 the map-based Land Register covered 57% of the land mass, and most of the rest is recorded in the older Register of Sasines, which is harder to search ([Registers of Scotland, *Land mass coverage in Scotland*](#src-ros-coverage)). It does need an up-to-date land valuation, which doesn't exist yet (see [What would make this more accurate](#what-would-make-this-more-accurate)).
- **Effects on the wider economy are not modelled.** The site's figures don't include any boost to economic growth from replacing other taxes.

## Who pays: can the tax be passed on?

A common worry is that landlords would simply add a land value tax to rents. Economists broadly agree that, for a tax on land alone, they mostly can't. The amount of land is fixed, so a tax doesn't reduce how much is available, and landlords already charge what the market will bear. The tax is instead 'capitalised': buyers pay less for land that carries a tax, so the cost falls on whoever owns the land when the tax is introduced. Adam Smith made this point about taxes on ground rents ([*The Wealth of Nations*](#src-smith), 1776, Book V, Chapter 2), and the Mirrlees Review reached the same view ([*Tax by Design*](#src-mirrlees), 2011, chapter 16).

The evidence on business rates points the same way, even though rates fall on buildings as well as land: a £1 change in rates was followed by a 45p to 85p opposite change in rents within two years ([Bond, Denny, Hall and McCluskey, 1996](#src-bond); see [Knock-on effects](#knock-on-effects) above). Tenants also pay council tax today, so replacing it with a land value tax on owners would leave them better off. In market lets the site assumes rents rise to take back part of that saving (60% on the central estimate); social tenants keep all of it. Tenants on Council Tax Reduction gain little, so a rent rise could leave them worse off unless housing support makes up the gap.

**Cutting other taxes can still raise rents.** If the swap cuts income tax, tenants have more to spend, and some of it is bid into higher rents where homes are scarce (see [Knock-on effects](#knock-on-effects): the site assumes 10p of each £1 cut on the central estimate, and a typical private tenant keeps about two-thirds of their own saving). This is not the land value tax being passed on: it would happen with any income tax cut, however it was paid for. The difference a land value tax makes is who keeps the rise. Higher rents mean higher land values and a higher tax, so most of the rise goes to the public rather than to landlords. Henry George made this the centre of his case: without a tax on land, the gains from progress end up in land rent ([*Progress and Poverty*](#src-george), 1879). Private tenants who pay little or no income tax still face the rise, so they gain mostly from council tax going.

**More homes should hold rents down.** A land value tax pushes the other way on rents over time. Holding land empty costs as much as using it, and building more on a plot adds nothing to the tax, unlike council tax bands and business rates, so owners have more reason to build more homes on the same land. Pennsylvania towns that taxed land more heavily than buildings saw more housing units, mostly more homes rather than bigger ones ([Banzhaf and Lavery, 2010](#src-banzhaf)), and Pittsburgh saw more building after it did so ([Oates and Schwab, 1997](#src-oates-schwab)), but studies disagree on the size of the effect because other changes happened at the same time. In Scotland the main limits on building are planning permission and infrastructure such as roads, water and schools, which a land value tax does not change, and new homes take years to arrive. So the site treats lower rents from more building as a likely benefit, not a promise, and does not count it. If it happens, it also trims the land rent the tax can collect.

The caveats are about timing and contracts, not the principle:

- Many commercial leases make the tenant responsible for all taxes on the property, so a tenant could carry the cost until the lease is renegotiated or the rent is reviewed.
- Rents change slowly while leases run, so the shift to owners takes time.
- The fall in land prices is a one-off loss for today's owners, including home owners with mortgages. This is the main argument for phasing a land value tax in and for transitional relief.

The site's revenue figures do not depend on who ends up paying. They estimate the land rent available to tax.

## Who could bring in a land value tax today

**A local land value tax is within Holyrood's powers now.** Under the [Scotland Act 1998](#src-scotland-act), tax is mostly reserved to Westminster, but local taxes that pay for council spending are devolved. The Scottish Parliament could therefore pass a law replacing council tax and business rates with a land value tax collected by councils, without asking Westminster. It has used this power before: the [Visitor Levy (Scotland) Act 2024](#src-visitor-levy) created a new local tax.

**Holyrood has brought rural land back onto the valuation roll before.** Shooting rights and deer forests were taken off the roll in 1995. The [Land Reform (Scotland) Act 2016](#src-lr-act-2016) put them back from April 2017, so their owners pay business rates again, though many small ones pay nothing under the Small Business Bonus Scheme. Taxing farmland or woodland, which are exempt today, would need the same kind of change in the law.

**A national land value tax would need Westminster's agreement.** A land value tax paid to the Scottish Government, rather than to councils, would be a new national tax. Section 80B of the [Scotland Act](#src-scotland-act) lets new taxes be devolved to Holyrood, but only by an Order in Council (a form of secondary legislation) approved by both Houses of the UK Parliament and by the Scottish Parliament. The two Parliaments used this route in 2024 to devolve a building safety levy ([Building Safety Order 2024](#src-building-safety)).

**What this means for the site.** The map, and cutting council tax and business rates in the tax swap's "What Holyrood could do now" view, describe something Holyrood could do today. Cutting Scottish income tax would need either a national land value tax agreed by the UK Parliament, or councils raising more from a local one so the Scottish Government could cut its grants to them and lower income tax instead. The "Independent Scotland" view assumes Scotland sets all its own taxes, so these limits don't apply there.

### Local or national: the trade-offs

**A local land value tax**, set and kept by each council:

- Holyrood could bring it in now, without Westminster.
- It ties the tax to the council whose services, roads and schools help give land its value, and voters can hold their council to account for the rate.
- But land values vary enormously between councils. Some would raise far more than their council tax and business rates, others far less, so money would still need to be shared between them, as the Scottish Government already does through its grants to councils.
- Councils might compete by cutting rates to attract business or residents.
- On its own it can replace only council tax and business rates.

**A national land value tax**, with one rate across Scotland:

- Sharing between richer and poorer areas is built in, and there is one set of rules and one valuation.
- It could raise enough to cut other taxes, such as income tax.
- But it needs Westminster's agreement today, and it moves decisions away from councils.

**A middle route** is a national valuation and rate, with the money passed to councils. That is broadly how Scottish business rates work now: the Scottish Government sets the rate, councils collect it, and the total is pooled and shared out.

**Where to see this on the site.** The map's net change view uses one rate across Scotland and compares what each council's land would raise with the council tax and business rates collected there today (see the [note under the map](index.html#mapnote)). The figures are about where the tax base is, not about who pays: a land value tax falls on landowners, while council tax falls on occupiers, so tenants can gain even where their council's figure is positive (see [Who pays](#who-pays-can-the-tax-be-passed-on)). The tax swap works at Scotland level, so it shows a national land value tax, or the middle route.

**What decides which councils come out ahead.** Mostly house prices. Building costs are similar across Scotland, so where homes sell for well above what they would cost to rebuild, the land under them is worth far more, while council tax rises only a little with value. Business land raises roughly what business rates raise today in every council, because both follow rents (partly because this site assumes the same land share of rent everywhere). So a council's share of commercial property makes little difference to its figure. Farmland adds a little in rural areas.

## What the estimates do not do

- **No individual properties.** Every figure is a council-area total or average. Nothing here is, or should be read as, a tax bill for any home, business or farm.
- **Mostly static.** Apart from the knock-on effects (including land rents rising as income tax is cut in the tax swap) and the optional land rent uplift, the estimates do not model how prices, rents, building or behaviour would respond to a reform, how spending on housing support would change as rents move, how a transition would work, or deferral schemes for people who are asset-rich and income-poor.
- **Land is valued as it is used today.** Homes are valued from today's prices and business property from today's rents, so a site counts only for what its current buildings earn. A land value tax would value each site at its best permitted use. A city-centre surface car park, a single-storey shed on a prime site or a bungalow on a plot zoned for flats would pay more than these estimates show. Greenfield land allocated for housing is counted at farmland value, and sites under 0.1 hectares, such as most gap sites, are left out of the vacant and derelict land survey. Underused land is therefore spread across all the categories and undercounted, not only in [Step 5](#step-5-vacant-and-derelict-land-in-towns).
- **Averages hide variation.** A council's average house price hides big differences between neighbourhoods. The next version will work at data-zone level (neighbourhoods of a few hundred homes) to show this.
- **Assumptions drive the answer.** The ranges are wide because the land share of non-domestic rents, the building value of homes (rebuild costs and depreciation), the yield that turns land values into rents, and how much of council tax, business rates and income tax returns to land are all genuinely uncertain. They are not statistical confidence intervals.

## How this compares with earlier work

The Scottish Land Commission's 2018 research report, [*Investigation of Potential Land Value Tax Policy Options for Scotland*](#src-slc-2018) (Hughes, McCluskey, Sayce, Shepherd and Wyatt, University of Reading), set out options for a land value tax and how it could be administered. It used a residual model for residential development land but did not publish a total land value for Scotland, so there is no official figure to benchmark against directly. Its figures for existing taxes (about £2.1bn of council tax billed and a £2.8bn non-domestic rates base in 2016-17) are consistent with the growth to today's £3.4bn and £3.1bn. Benchmarking these totals against an independent estimate is a priority while the site is in beta.

## What would make this more accurate

Everything listed below is data the model does not use yet, in three groups.

Already included since version 0.2: real floor areas from Domestic Energy Performance Certificates, the mix of flats and houses from the Scottish House Condition Survey, and the Scottish Vacant and Derelict Land Survey 2025 (see [Steps 1](#step-1-homes-residual-valuation) and [5](#step-5-vacant-and-derelict-land-in-towns)).

### 1. Open data not yet used

| Data | What it would improve | Status |
|---|---|---|
| Age of homes (EPC construction age bands, House Condition Survey Table 3) | Depreciation that varies by council instead of one figure for Scotland. Needs evidence on how much value older buildings really lose, since many pre-1919 tenements and villas sell for more than newer homes. | Data in hand; the depreciation evidence is the gap. |
| EPC data zone codes | Neighbourhood floor areas, and recovering the 12% of certificates with no council recorded (about half have a data zone code). | Data in hand, planned for the data-zone version. |
| Vacant and Derelict Land Survey site register | Values for each site by location instead of a council average. | Open on the Spatial Hub, Scotland's local government data portal; not yet added. |
| National Records of Scotland small area dwelling estimates and Registers of Scotland data-zone house prices | Neighbourhood-level estimates instead of council averages. | Open, planned for the data-zone version. |
| ONS Standard Area Measurements | Exact land areas, replacing figures copied from a secondary source. | Open, easy fix. |

### 2. Data that exists but is paid for or restricted

- **Sale-by-sale property prices** from Registers of Scotland. Published averages are free, but full transaction data with property details is sold commercially. It would allow land values to be estimated statistically from prices, rather than by subtracting building costs.
- **Professional rebuild cost tables** (BCIS). Detailed costs by house type, age and region are behind a subscription. The model currently uses summary rates republished by a council.
- **The full non-domestic valuation roll with rental evidence.** Individual entries can be looked up free on the Scottish Assessors' portal, but bulk data is sold, and the rental evidence behind each valuation is not published. This would let the land share of rent vary by property type and street, which is the model's least evidenced assumption.
- **Commercial rents and yields** from property data companies, to check the yields used to turn values into rents.
- **Land sale prices with land type.** Rural land sales are registered, but prices by land type (hill, arable, forestry) are only available as small samples in agents' reports and the Scottish Land Commission's market reports.

### 3. Data that does not exist yet

- **An official land-only valuation.** This is the biggest gap. No public body in Scotland values land separately from buildings. The Scottish Land Commission's [*A five-year route to modernising land tax administration*](#src-slc-route) (August 2026) notes that about 90% of Scotland's land area, mainly farmland and woodland, is not on any valuation roll, and that council tax still uses 1991 values. A land value tax would need a regular, public land valuation, and building one would also make estimates like these far more reliable.
- **An up-to-date valuation of homes.** Council tax bands have not been revalued since 1991, so there is no current official value for each home. The new Bands I and J planned for 2028 will value homes worth over £1m at 1 April 2026 prices, fewer than 1% of homes ([consultation, 2026](#src-ct-high-value)).
- **Complete land ownership and use data** linked to values, for every parcel, including land that has never been sold.

## Version history

### What changed in version 0.3

Version 0.3 corrects the knock-on effects after an independent review. The money needed is about the same (£6.5bn to £6.7bn), but the land rent available to pay it is smaller.

| Central estimate | Version 0.2 | Version 0.3 |
|---|---|---|
| Land rent added back when council tax and business rates go | £4.3bn | £2.6bn |
| Taxable land rent once both taxes are scrapped | £15.7bn | £13.1bn |
| Share of that land rent needed to replace both taxes | 42% | 52% |
| Range of that share, generous to cautious | 27% to 82% | 33% to over 100% |

What changed:

- **The uplift now applies only where rents are set in a market.** Social rents are set by policy, so scrapping council tax would leave social tenants better off rather than raise rents. Schools, hospitals, police stations and other public buildings pay no market rent. Rates on Scottish Water and railway property, and on national utility networks, are passed on to customers under price regulation. None of these now get the uplift. In version 0.2 the utilities' rates also got the uplift even though their land is left out of the base.
- **The business rates capitalisation rate is now 25% / 50% / 75%,** not 50% / 75% / 100%, based on independent studies (see [Knock-on effects](#knock-on-effects)).
- **Land under council-owned homes is left out of the base.**
- **Farmland ranges are narrower** ([Step 3](#step-3-farmland)).
- **Only devolved tax changes count against Holyrood** in the tax swap's Holyrood view.
- The methodology text had cautious and generous reversed for the land value floor and the rental yield. The code was right; the text is now corrected. Two citations for council tax capitalisation are also corrected.

Leaving social homes, public buildings and utilities out of the uplift, and council housing out of the base, moves the central share from 42% to about 49%. The lower business rates capitalisation rate takes it to 52%.

### What changed in version 0.2

Version 0.2 replaces the single house-size assumption with real floor areas, prices flats and houses separately, and adds vacant and derelict land in towns.

| | Version 0.1 | Version 0.2 | Change |
|---|---|---|---|
| Annual rental value of land, central | £11.8bn | £11.3bn | −£0.4bn (−4%) |
| Range, cautious to generous | £6.3bn to £18.2bn | £6.0bn to £17.7bn | about −£0.3bn to −£0.5bn |
| Capital value of land, central | £297bn | £286bn | −£11bn |
| Share of land rent to replace council tax and business rates, central, before knock-on effects | 55% | 57% | +2 points |

Why it moved:

- **Homes are slightly bigger than previously assumed.** The average across Scotland's stock is about 92 m², against the 90 m² assumed in version 0.1. Rural homes are much bigger (about 106 to 111 m² in Aberdeenshire, Orkney and Na h-Eileanan Siar) and city homes smaller (77 m² in Glasgow).
- **Flats cost more to build per m² than houses**, so costing them separately raises building values a little in flat-heavy places.
- Together these lower the land rent from homes by £0.5bn (central). The effect is uneven: estimated land rent falls by 10 to 21% in rural councils such as Na h-Eileanan Siar, Aberdeenshire, the Borders and Highland, and rises by 9 to 27% in places with smaller homes, such as Glasgow, North Lanarkshire, Dundee and West Dunbartonshire.
- **Vacant and derelict land adds about £0.1bn** a year (£0.02bn to £0.27bn across the range), mostly in Glasgow and North Lanarkshire.

The range is still wide. Better floor areas improve the pattern between councils more than they narrow the national range, which is mainly driven by the rebuild cost, depreciation and the non-domestic land share.

## Sources

Each short citation on this page links to its entry here, and each entry links to the original. Official data is Crown copyright, used under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/), except where noted.

### Data used in the model

- <span id="src-nrs-dwellings"></span>National Records of Scotland (2026), [*Households and dwellings in Scotland, 2025*](https://nrscotland.gov.uk/publications/households-and-dwellings-in-scotland-2025/).
- <span id="src-nrs-pop"></span>National Records of Scotland, [*Mid-2025 population estimates*](https://www.nrscotland.gov.uk/publications/mid-2025-population-estimates/).
- <span id="src-ukhpi"></span>HM Land Registry, Registers of Scotland and ONS, [*UK House Price Index: Scotland, December 2025*](https://www.gov.uk/government/statistics/uk-house-price-index-for-december-2025/uk-house-price-index-scotland-december-2025).
- <span id="src-ct-datasets"></span>Scottish Government, [*Council Tax datasets*](https://www.gov.scot/publications/council-tax-datasets/): chargeable dwellings September 2025; Council Tax by band 2025-26.
- <span id="src-ct-collection"></span>Scottish Government (2026), [*Council Tax Collection Statistics 2025-26*](https://www.gov.scot/publications/council-tax-collection-statistics-2025-26/).
- <span id="src-ndr-income"></span>Scottish Government, [*Non-domestic rates income statistics*](https://www.gov.scot/publications/non-domestic-rates-income-statistics/), August 2026 update.
- <span id="src-ndr-reval"></span>Scottish Government (2026), [*Non-domestic rates revaluation 2026 statistics*](https://www.gov.scot/publications/non-domestic-rates-revaluation-2026-statistics/): publication tables, and additional tables of gross bills by council, property class and core description.
- <span id="src-agcensus"></span>Scottish Government, [*Results from the Scottish Agricultural Census: June 2025*](https://www.gov.scot/publications/results-from-the-scottish-agricultural-census-june-2025/).
- <span id="src-epc"></span>Scottish Government, [*Domestic Energy Performance Certificates*](https://data.gov.scot/dataset/domestic_energy_performance_certificates___dataset_to_q1_2026), data.gov.scot, current certificates Q4 2016 to Q3 2026. Non-address fields only; addresses are not used or stored.
- <span id="src-shcs"></span>Scottish Government (2026), [*Scottish House Condition Survey: Local Authority Analysis 2022-2024*](https://www.gov.scot/publications/scottish-house-condition-survey-local-authority-tables-2022-2024/).
- <span id="src-tenure"></span>Scottish Government, [*Housing statistics: stock by tenure*](https://www.gov.scot/publications/housing-statistics-stock-by-tenure/), 2025.
- <span id="src-svdls"></span>Scottish Government (2026), [*Scottish Vacant and Derelict Land Survey 2025*](https://www.gov.scot/publications/scottish-vacant-and-derelict-land-survey-2025/).
- <span id="src-gers"></span>Scottish Government (2026), [*Government Expenditure and Revenue Scotland 2025-26*](https://www.gov.scot/publications/government-expenditure-revenue-scotland-2025-26/).
- <span id="src-boundaries"></span>Office for National Statistics, *Local Authority Districts (December 2024) Boundaries UK BUC*, from the [ONS Open Geography Portal](https://geoportal.statistics.gov.uk/). Source: Office for National Statistics licensed under the Open Government Licence v.3.0. Contains OS data © Crown copyright and database right 2024.
- <span id="src-land-area"></span>Council land areas from ONS Standard Area Measurements, as listed on [Wikipedia, *Subdivisions of Scotland*](https://en.wikipedia.org/wiki/Subdivisions_of_Scotland), to be replaced with the ONS file directly.
- <span id="src-strutt"></span>Strutt & Parker (2026), [*Scottish Farmland Market Review*](https://rural.struttandparker.com/publication/scottish-farmland-market-review/), February 2026 (published prices).
- <span id="src-slc-rlmdr"></span>Scottish Land Commission (2025), [*Rural Land Market Data Report 2025*](https://www.landcommission.gov.scot/downloads/6937e3a410fb2_Rural-Land-Market-Data-Report-2025.pdf).
- <span id="src-rents"></span>Scottish Government (2025), [*Private Sector Rent Statistics, Scotland, 2010 to 2025*](https://www.gov.scot/publications/private-sector-rent-statistics-scotland-2010-to-2025/).
- <span id="src-nrs-settlements"></span>National Records of Scotland (2022), [*Population estimates for settlements and localities in Scotland, mid-2020*](https://nrscotland.gov.uk/publications/population-estimates-for-settlements-and-localities-in-scotland-mid-2020).
- <span id="src-cec-cost"></span>City of Edinburgh Council, [*Cost of works*](https://www.edinburgh.gov.uk/building-warrants/cost-works) (BCIS-based rates, Q2 2025 to Q1 2026).
- <span id="src-hmrc-rental"></span>HM Revenue and Customs, [*Property rental income statistics*](https://www.gov.uk/government/statistics/property-rental-income-statistics).
- <span id="src-ros-coverage"></span>Registers of Scotland, [*Land mass coverage in Scotland*](https://www.ros.gov.uk/performance/land-register-completion/land-mass-coverage-in-scotland).
- <span id="src-crown-estate"></span>Crown Estate Scotland (2025), [*Annual Report and Accounts to 31 March 2025*](https://crownestatescotland.com/sites/default/files/2025-12/Annual%20Report%20and%20Accounts%20to%2031%20March%202025%20-%20Web.pdf).
- <span id="src-scotwind-foi"></span>Scottish Government (2026), [*Information relating to ScotWind option fees: FOI release*](https://www.gov.scot/publications/foi-202600514906/) (202600514906).
- <span id="src-budget-2526"></span>Scottish Government (2024), [*Scottish Budget 2025-26*](https://www.gov.scot/publications/scottish-budget-2025-2026/), Annex A.
- <span id="src-ff-outturn"></span>Scottish Government (2026), [*Fiscal framework outturn report: 2026*](https://www.gov.scot/publications/fiscal-framework-outturn-report-2026/).
- <span id="src-borrowing"></span>Scottish Government (2025), [*Scottish Budget 2025 to 2026: Scottish Government borrowing*](https://www.gov.scot/publications/scottish-budget-2025-2026-scottish-government-borrowing/).

### Research, law and other works cited

- <span id="src-ct-reform"></span>Scottish Government (2025), [*Revaluation and reform of council tax in Scotland: design considerations and potential impacts*](https://www.gov.scot/publications/revaluation-reform-council-tax-scotland-design-considerations-potential-impacts/), prepared with the Institute for Fiscal Studies.
- <span id="src-slc-route"></span>Scottish Land Commission (2026), [*A five-year route to modernising land tax administration*](https://www.landcommission.gov.scot/a-five-year-route-to-modernising-land-tax-administration).
- <span id="src-slc-2018"></span>Hughes, C., McCluskey, W., Sayce, S., Shepherd, E. and Wyatt, P. (2018), *Investigation of Potential Land Value Tax Policy Options for Scotland*, University of Reading for the Scottish Land Commission ([Commission's summary](https://www.landcommission.gov.scot/news/report-examines-merits-of-land-value-tax-in-scotland)).
- <span id="src-scotland-act"></span>[Scotland Act 1998](https://www.legislation.gov.uk/ukpga/1998/46), section 80B and Schedule 5 (Head A1, fiscal policy, which excepts local taxes to fund local authority expenditure).
- <span id="src-visitor-levy"></span>[Visitor Levy (Scotland) Act 2024](https://www.legislation.gov.uk/asp/2024/8).
- <span id="src-lr-act-2016"></span>[Land Reform (Scotland) Act 2016](https://www.legislation.gov.uk/asp/2016/18), section 74 (non-domestic rates on shootings and deer forests).
- <span id="src-lrrg"></span>Land Reform Review Group (2014), [*The Land of Scotland and the Common Good*](https://www.gov.scot/publications/land-reform-review-group-final-report-land-scotland-common-good/), final report.
- <span id="src-ndr-policy"></span>Scottish Government, [*Non-domestic rates (business rates)*](https://www.gov.scot/policies/local-government/non-domestic-rates/), rates for 2026-27.
- <span id="src-lbtt"></span>Scottish Government, [*Land and Buildings Transaction Tax*](https://www.gov.scot/policies/taxes/land-and-buildings-transaction-tax/).
- <span id="src-ct-high-value"></span>Scottish Government (2026), [*Council Tax High-Value Property Bands (Mansion Tax): consultation*](https://www.gov.scot/publications/consultation-council-tax-high-value-property-bands-mansion-tax/).
- <span id="src-empty-homes"></span>SPICe, the Scottish Parliament Information Centre (2026), ['New Scottish council tax powers for empty and second homes'](https://spice-spotlight.scot/2026/03/24/new-scottish-council-tax-powers-for-empty-and-second-homes/), and Scottish Government, [*Local government finance circular 6/2026*](https://www.gov.scot/publications/local-government-finance-circular-6-2026-council-tax-on-second-and-long-term-empty-homes-guidance/).
- <span id="src-building-safety"></span>[Scotland Act 1998 (Specification of Devolved Tax) (Building Safety) Order 2024](https://www.legislation.gov.uk/ukdsi/2024/9780348263404).
- <span id="src-tfeu"></span>[Treaty on the Functioning of the European Union, Article 126](https://eur-lex.europa.eu/eli/treaty/tfeu_2016/art_126/oj/eng), and [Protocol (No 12) on the excessive deficit procedure](https://eur-lex.europa.eu/eli/treaty/tfeu_2016/pro_12/oj/eng), which sets the 3% reference value.
- <span id="src-smith"></span>Smith, A. (1776), [*The Wealth of Nations*](https://www.gutenberg.org/ebooks/3300), Book V, Chapter 2.
- <span id="src-george-1889"></span>George, H. (1889), ['Single tax: limited or unlimited'](https://cooperative-individualism.org/george-henry_single-tax-limited-or-unlimited-1889.htm).
- <span id="src-george"></span>George, H. (1879), [*Progress and Poverty*](https://www.gutenberg.org/ebooks/55308).
- <span id="src-mirrlees"></span>Mirrlees, J. and others (2011), [*Tax by Design*](https://ifs.org.uk/mirrlees-review), Institute for Fiscal Studies and Oxford University Press, chapter 16.
- <span id="src-oecd"></span>OECD (2010), [*Tax Policy Reform and Economic Growth*](https://doi.org/10.1787/9789264091085-en), OECD Tax Policy Studies No. 20.
- <span id="src-bond"></span>Bond, S., Denny, K., Hall, J. and McCluskey, W. (1996), ['Who pays business rates?'](https://ideas.repec.org/a/ifs/fistud/v17y1996i1p19-35.html), *Fiscal Studies* 17(1), 19-35.
- <span id="src-lockwood"></span>Lockwood, B. and Tam, E. (2026), [*Impacts of taxation on small businesses: business rates in the UK*](https://doi.org/10.58248/RR102), Parliamentary Office of Science and Technology research briefing RR102.
- <span id="src-regeneris"></span>Regeneris Consulting (2016), research on the economic incidence of business rates for the British Property Federation, British Council for Offices and British Council of Shopping Centres. Not published online; [summary by Wedlake Bell](https://wedlakebell.com/business-rates-who-pays-and-why-it-matters).
- <span id="src-oates-1969"></span>Oates, W. (1969), ['The effects of property taxes and local public spending on property values'](https://doi.org/10.1086/259584), *Journal of Political Economy* 77(6), 957-971.
- <span id="src-palmon-smith"></span>Palmon, O. and Smith, B. (1998), ['New evidence on property tax capitalization'](https://doi.org/10.1086/250041), *Journal of Political Economy* 106(5), 1099-1128.
- <span id="src-hoj"></span>Høj, A., Jørgensen, M. and Schou, P. (2018), ['Land tax changes and full capitalisation'](https://doi.org/10.1111/1475-5890.12163), *Fiscal Studies* 39(2), 365-380.
- <span id="src-drayton"></span>Drayton, E., Levell, P. and Sturrock, D. (2024), [*The determinants of local housing supply in England*](https://ifs.org.uk/sites/default/files/2024-07/WP202435-The-determinants-of-local-housing-supply-in-england.pdf), IFS working paper W24/35.
- <span id="src-basten"></span>Basten, C., von Ehrlich, M. and Lassmann, A. (2017), ['Income taxes, sorting and the costs of housing: evidence from municipal boundaries in Switzerland'](https://ideas.repec.org/a/wly/econjl/v127y2017i601p653-687.html), *Economic Journal* 127(601), 653-687.
- <span id="src-lha"></span>Scottish Government, [*Local Housing Allowance rates: 2026 to 2027*](https://www.gov.scot/publications/local-housing-allowance-rates/pages/2026-to-2027/) (all rates frozen at those set on 31 January 2024).
- <span id="src-gibbons"></span>Gibbons, S. and Manning, A. (2006), ['The incidence of UK housing benefit: evidence from the 1990s reforms'](https://eprints.lse.ac.uk/20011/), *Journal of Public Economics* 90(4-5), 799-822.
- <span id="src-brewer"></span>Brewer, M., Browne, J., Emmerson, C., Hood, A. and Joyce, R. (2019), ['The curious incidence of rent subsidies: evidence of heterogeneity from administrative data'](https://doi.org/10.1016/j.jue.2019.103198), *Journal of Urban Economics* 114, 103198.
- <span id="src-banzhaf"></span>Banzhaf, H. S. and Lavery, N. (2010), ['Can the land tax help curb urban sprawl? Evidence from growth patterns in Pennsylvania'](https://ideas.repec.org/a/eee/juecon/v67y2010i2p169-179.html), *Journal of Urban Economics* 67(2), 169-179.
- <span id="src-oates-schwab"></span>Oates, W. and Schwab, R. (1997), ['The impact of urban land taxation: the Pittsburgh experience'](https://doi.org/10.1086/NTJ41789240), *National Tax Journal* 50(1), 1-21.
- <span id="src-arnott-stiglitz"></span>Arnott, R. and Stiglitz, J. (1979), ['Aggregate land rents, expenditure on public goods, and optimal city size'](https://doi.org/10.2307/1884466), *Quarterly Journal of Economics* 93(4), 471-500.
- <span id="src-hilber-vermeulen"></span>Hilber, C. and Vermeulen, W. (2016), ['The impact of supply constraints on house prices in England'](https://doi.org/10.1111/ecoj.12213), *Economic Journal* 126(591), 358-405.
- <span id="src-imf-pfmh"></span>International Monetary Fund, *Public Finances in Modern History* database, government expenditure as a share of GDP, via [Our World in Data](https://ourworldindata.org/grapher/historical-gov-spending-gdp).
- <span id="src-gaffney"></span>Gaffney, M. (2009), ['The hidden taxable capacity of land: enough and to spare'](https://doi.org/10.1108/03068290910947930), *International Journal of Social Economics* 36(4), 328-411.
- <span id="src-doucet"></span>Doucet, L. (2021), [*Does Georgism work?*](https://www.astralcodexten.com/p/does-georgism-work-is-land-really), a series of guest posts on Astral Codex Ten.
