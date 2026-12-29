# Sales Analytics Dashboard: Power BI Case Study

**The average delivery looked fine (6.2 days). 225 of 625 orders still missed the 7-day target.** By Bernard Joseph, Data Analyst | BI Analyst.

[Case study PDF](assets/documents/Sales_Analytics_BI_Portfolio_Case_Study.pdf) · [Video demonstration](https://youtu.be/VsWR1EkGPHU) · [LinkedIn](https://www.linkedin.com/in/bernard-joseph-oyakhilome)

![Executive Summary](assets/images/executive-summary.jpeg)

## Overview

A self-directed project simulating a sales analytics engagement: 13 months of order-level data (December 2023 to December 2024), 5 regions, 7 products, £2,041,646 revenue.

## Business problem

Sales, regional and operations teams typically work from separate reports with inconsistent definitions. Averages hide risk, and volatility can be mistaken for growth.

## Objectives

One filterable, drill-through view of sales performance, product mix, regional trends and delivery reliability.

## Tools

Power BI Desktop · DAX · Power Query · SQL · Excel

## Methodology

1. Extract and validate with SQL.
2. Shape in Power Query.
3. Model as a star schema.
4. Write DAX measures (Calendar-table month-on-month, rolling 3-month with DATESINPERIOD, growth categories, ranking colours).
5. Build four pages and trace every insight back to order-level rows.

## Key findings

- **64%** on-time (400 of 625 orders within 7 days), despite a 6.2-day average.
- West revenue fell **93%**, from £69,904 (April 2024) to £4,581 (June 2024).
- Growth is stop-start: **44%** of revenue came in region-months up over 20%, and **35%** in region-months that fell.
- **Phone in Central (£14K)** is the weakest product and region combination.
- Furniture (Chair and Desk) is **25%** of revenue.
- October 2024 was the peak month (**£192,662**). August and September were the lowest of 2024.

## Recommendations (proposed)

1. Investigate Phone in Central first.
2. Treat West's volatility as an operations question first.
3. Report the on-time rate ahead of average delivery time.

## Dashboard preview

| Sales Performance | Product and Region |
|---|---|
| ![Sales Performance](assets/images/sales-performance.jpeg) | ![Product and Region](assets/images/product-region.jpeg) |

![Operations and Trends](assets/images/operations-trends.jpeg)

## Repository structure

```text
index.html  README.md  _config.yml  .gitignore
assets/  css/  js/  images/  documents/  fonts/  icons/
```

## View locally

Run `python -m http.server` in this folder and open `http://localhost:8000`.

## Deploy with GitHub Pages

1. On GitHub, select **+** > **New repository**, name it `sales-analytics-dashboard`, choose **Public**, then **Create repository**.
2. Select **uploading an existing file**, drag in the contents of this folder and **Commit changes**.
3. Open **Settings** > **Pages**. Set **Source** to **Deploy from a branch**, **Branch** to **main**, folder **/ (root)**, then **Save**.

## Analyst

[Bernard Joseph on LinkedIn](https://www.linkedin.com/in/bernard-joseph-oyakhilome)
