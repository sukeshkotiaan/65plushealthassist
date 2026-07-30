export type BlogCategory = "Medicare Basics" | "Enrollment" | "Cost & Benefits";

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  category: BlogCategory;
  publishedAt: string;
  excerpt: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "what-is-medicare-advantage",
    title: "What Is Medicare Advantage? A Simple Guide for Seniors",
    metaDescription: "Learn what Medicare Advantage (Part C) is, how it works, and why over 30 million Americans choose it over Original Medicare.",
    category: "Medicare Basics",
    publishedAt: "2026-01-15",
    excerpt: "Medicare Advantage bundles hospital, medical, and often prescription coverage into one plan — often with extra benefits at no added cost.",
    content: `## What Is Medicare Advantage?

Medicare Advantage (also called Medicare Part C) is an alternative way to receive your Medicare benefits. Instead of getting coverage through Original Medicare (Parts A and B) plus a separate Part D drug plan, you enroll in a single plan from a private insurance company approved by Medicare.

## How It Works

Medicare pays the insurance company a fixed amount per member. The company must cover everything Original Medicare covers, but can set its own rules for costs and networks. Most plans include prescription drug coverage and extra benefits like dental, vision, and fitness programs.

## Who Can Enroll?

You must be enrolled in Medicare Part A and Part B, live in the plan's service area, and not have End-Stage Renal Disease (with some exceptions). You can enroll during your Initial Enrollment Period at 65 or during Annual Enrollment.

## Medicare Advantage vs Original Medicare

Original Medicare lets you see any doctor who accepts Medicare nationwide. Medicare Advantage plans typically use provider networks but often cost less out-of-pocket and include benefits Original Medicare doesn't cover.

## Is It Right for You?

Consider your doctors, prescriptions, budget, and whether you value extra benefits. A licensed Medicare agent can compare every plan in your area for free.`,
  },
  {
    slug: "turning-65-medicare-checklist",
    title: "Turning 65? Your Complete Medicare Enrollment Checklist",
    metaDescription: "A step-by-step checklist for adults turning 65: when to enroll, what documents you need, and how to avoid costly penalties.",
    category: "Enrollment",
    publishedAt: "2026-01-20",
    excerpt: "Turning 65 triggers your Initial Enrollment Period. Follow this checklist to enroll on time and avoid permanent penalties.",
    content: `## 3 Months Before Your 65th Birthday

- Mark your 7-month Initial Enrollment Period on your calendar
- Gather your Social Security number and employment history
- List your current doctors and prescriptions
- Research Medicare Advantage vs Original Medicare options

## At Age 65

- Enroll in Medicare Part A (usually automatic if you receive Social Security)
- Enroll in Medicare Part B if not automatically enrolled
- Choose Medicare Advantage or Original Medicare + Part D
- Consider Medigap if choosing Original Medicare

## Documents You'll Need

- Social Security card or number
- Proof of current health coverage (if delaying Part B)
- List of medications with dosages
- Preferred doctors and hospital names

## Avoid These Mistakes

Missing your IEP can result in permanent Part B late enrollment penalties. Enrolling in the first 3 months of your IEP ensures coverage starts on your birthday month.`,
  },
  {
    slug: "medicare-part-b-cost-2026",
    title: "How Much Does Medicare Part B Cost in 2026?",
    metaDescription: "Understand Medicare Part B premiums, deductibles, and coinsurance for 2026. Learn about IRMAA surcharges and assistance programs.",
    category: "Cost & Benefits",
    publishedAt: "2026-02-01",
    excerpt: "The standard Part B premium is approximately $185/month in 2026, but your actual cost depends on income and enrollment timing.",
    content: `## Standard Part B Premium

Most beneficiaries pay the standard Part B premium, approximately $185 per month in 2026. This is deducted from your Social Security check if you receive benefits.

## Income-Related Monthly Adjustment (IRMAA)

If your modified adjusted gross income exceeds certain thresholds, you pay an additional IRMAA surcharge. This affects roughly 7% of Medicare beneficiaries.

## Part B Deductible and Coinsurance

After meeting the annual deductible ($257 in 2026), Medicare pays 80% of approved amounts for most services. You pay 20% coinsurance — with no out-of-pocket maximum under Original Medicare.

## How Medicare Advantage Affects Part B

You still pay your Part B premium with Medicare Advantage, but many plans have $0 additional monthly premiums and include an out-of-pocket maximum that Original Medicare lacks.`,
  },
  {
    slug: "initial-enrollment-period-explained",
    title: "Medicare Initial Enrollment Period (IEP) Explained",
    metaDescription: "Everything you need to know about your 7-month Medicare Initial Enrollment Period and why missing it costs you money.",
    category: "Enrollment",
    publishedAt: "2026-02-05",
    excerpt: "Your IEP is a 7-month window around your 65th birthday. Enroll early to avoid gaps in coverage and late penalties.",
    content: `## When Is Your IEP?

Your Initial Enrollment Period starts 3 months before your 65th birthday month, includes your birthday month, and ends 3 months after — totaling 7 months.

## Coverage Start Dates

Enroll in months 1-3 before your birthday: coverage starts the 1st of your birthday month. Enroll in your birthday month: coverage starts the 1st of the following month. Enroll after your birthday month: coverage is delayed 1-3 months.

## What to Enroll In

During your IEP, you can enroll in Part A, Part B, Medicare Advantage (Part C), and Part D. If you choose Original Medicare, consider Medigap during your 6-month Medigap Open Enrollment Period.

## Late Enrollment Penalties

Missing Part B enrollment results in a 10% premium penalty for each 12-month period you were eligible but didn't enroll. Part D late enrollment penalties are also permanent.`,
  },
  {
    slug: "medicare-advantage-vs-original-medicare",
    title: "Medicare Advantage vs Original Medicare: Which Is Better?",
    metaDescription: "Compare Medicare Advantage and Original Medicare side by side. Understand costs, networks, and benefits to make the right choice at 65.",
    category: "Medicare Basics",
    publishedAt: "2026-02-10",
    excerpt: "Neither option is universally better — the right choice depends on your doctors, prescriptions, budget, and lifestyle.",
    content: `## Original Medicare Overview

Original Medicare (Parts A and B) covers hospital and medical services. You can see any doctor nationwide who accepts Medicare. You pay 20% coinsurance with no annual cap, and must add Part D and Medigap separately.

## Medicare Advantage Overview

Medicare Advantage bundles Parts A, B, and usually D into one plan. Plans use provider networks but often have $0 premiums, out-of-pocket maximums, and extra benefits like dental and vision.

## Cost Comparison

Original Medicare + Medigap + Part D can cost $300-500+/month in premiums. Many Medicare Advantage plans have $0 additional premium beyond Part B.

## Provider Flexibility

Original Medicare offers the most provider freedom. Medicare Advantage HMOs require in-network care; PPOs allow out-of-network at higher cost.

## Making Your Decision

List your doctors, prescriptions, and healthcare priorities. A licensed agent can model costs for both options in your ZIP code.`,
  },
  {
    slug: "annual-enrollment-period-guide",
    title: "Medicare Annual Enrollment Period (AEP): What You Need to Know",
    metaDescription: "The Medicare Annual Enrollment Period runs October 15 – December 7. Learn how to review and switch your Medicare plan.",
    category: "Enrollment",
    publishedAt: "2026-02-15",
    excerpt: "Every fall, Medicare beneficiaries can review and change their coverage during AEP. Don't miss this chance to optimize your plan.",
    content: `## AEP Dates and Rules

The Annual Enrollment Period runs October 15 through December 7 each year. Changes take effect January 1. You can switch from Original Medicare to Medicare Advantage, change MA plans, or switch back to Original Medicare.

## Why Review Your Plan Annually

Plans change benefits, premiums, and formularies every year. Your doctors may leave networks. Your prescriptions may move to higher cost tiers. An annual review prevents surprise costs.

## What You Can Do During AEP

- Enroll in a Medicare Advantage plan for the first time
- Switch from one MA plan to another
- Return to Original Medicare and add Part D
- Change Part D prescription drug plans

## How to Prepare

Request your plan's Annual Notice of Change (ANOC) by September. Compare your current plan against alternatives. A licensed agent can review all options in your area for free.`,
  },
  {
    slug: "does-medicare-cover-dental",
    title: "Does Medicare Cover Dental? What Seniors Need to Know",
    metaDescription: "Original Medicare doesn't cover routine dental, but many Medicare Advantage plans include dental benefits. Learn your options.",
    category: "Cost & Benefits",
    publishedAt: "2026-02-20",
    excerpt: "Dental coverage is one of the biggest gaps in Original Medicare — but Medicare Advantage plans often fill it at no extra cost.",
    content: `## Original Medicare and Dental

Original Medicare does not cover routine dental care — cleanings, fillings, crowns, or dentures. It only covers dental services that are integral to a covered medical procedure.

## Medicare Advantage Dental Benefits

Many Medicare Advantage plans include dental coverage at no additional premium. Benefits typically include cleanings, X-rays, and sometimes major services like crowns and dentures.

## Standalone Dental Plans

If you have Original Medicare, you can purchase a standalone dental plan. Costs vary from $20-50/month depending on coverage level.

## What to Look For

Check annual maximums, waiting periods, and whether your preferred dentist is in-network. Some MA plans offer $1,000-3,000 annual dental allowances.`,
  },
  {
    slug: "medicare-prescription-drug-coverage",
    title: "Understanding Medicare Part D Prescription Drug Coverage",
    metaDescription: "How Medicare Part D works, what it costs, and how to choose a plan that covers your medications at the lowest price.",
    category: "Medicare Basics",
    publishedAt: "2026-02-25",
    excerpt: "Part D helps pay for prescription drugs. Most Medicare Advantage plans include it, or you can buy a standalone Part D plan.",
    content: `## What Part D Covers

Medicare Part D covers prescription medications. Plans are offered by private insurers and must cover at least two drugs in each therapeutic category.

## How to Get Part D

You can get Part D through a standalone plan (with Original Medicare) or bundled in a Medicare Advantage plan. You must have creditable drug coverage or face late enrollment penalties.

## Understanding Formularies

Each plan has a formulary — a list of covered drugs organized into tiers. Tier 1 (generic) costs least; Tier 4-5 (specialty) costs most. Always check your medications before enrolling.

## The Coverage Gap

The Part D coverage gap (donut hole) has been significantly reduced. In 2026, once you and your plan spend $5,030, you pay 25% of drug costs until reaching catastrophic coverage.`,
  },
  {
    slug: "medicare-late-enrollment-penalty",
    title: "Medicare Late Enrollment Penalties: How to Avoid Them",
    metaDescription: "Late enrollment in Part B or Part D can result in permanent premium penalties. Learn the rules and how to avoid costly mistakes.",
    category: "Enrollment",
    publishedAt: "2026-03-01",
    excerpt: "Missing your enrollment window can increase your Medicare premiums for life. Here's how to stay penalty-free.",
    content: `## Part B Late Enrollment Penalty

If you don't enroll in Part B during your IEP and don't have qualifying employer coverage, you pay a 10% premium penalty for each 12-month period you were eligible but didn't enroll. This penalty is permanent.

## Part D Late Enrollment Penalty

If you go 63+ days without creditable prescription coverage after becoming eligible, you pay a penalty of 1% of the national base premium per month without coverage. This is also permanent.

## Exceptions to Penalties

You avoid penalties if you have creditable employer coverage, are covered under a spouse's plan, or qualify for a Special Enrollment Period when that coverage ends.

## How to Fix a Penalty

Penalties generally cannot be removed once applied. The best strategy is enrolling on time during your IEP or SEP.`,
  },
  {
    slug: "medicare-advantage-extra-benefits",
    title: "Extra Benefits in Medicare Advantage Plans",
    metaDescription: "Discover the extra benefits Medicare Advantage plans offer: dental, vision, hearing, gym memberships, OTC allowances, and more.",
    category: "Cost & Benefits",
    publishedAt: "2026-03-05",
    excerpt: "Medicare Advantage plans often include benefits Original Medicare doesn't — at no additional monthly cost.",
    content: `## Common Extra Benefits

Medicare Advantage plans frequently include dental, vision, hearing, fitness memberships (SilverSneakers), transportation to appointments, and over-the-counter health product allowances.

## Dental and Vision

Many plans cover annual cleanings, eye exams, and eyeglasses. Premium plans may include major dental work and higher eyewear allowances.

## Fitness Programs

SilverSneakers and Renew Active provide free gym memberships at participating locations — a benefit valued at $500+/year.

## OTC Allowances

Quarterly allowances ($50-150/quarter) for health products like vitamins, pain relievers, and first aid supplies at participating pharmacies.

## Meal Delivery and Home Care

Some plans offer meal delivery after hospital stays and limited in-home support services.`,
  },
  {
    slug: "employer-coverage-and-medicare",
    title: "Employer Coverage and Medicare: When to Enroll at 65",
    metaDescription: "Still working at 65? Learn when to keep employer coverage, when to enroll in Medicare, and how to avoid penalties.",
    category: "Enrollment",
    publishedAt: "2026-03-10",
    excerpt: "If you have employer health coverage at 65, you may be able to delay Medicare enrollment — but the rules are specific.",
    content: `## Working Past 65

If you or your spouse actively works for an employer with 20+ employees, you can delay Part B enrollment without penalty. The employer plan is primary; Medicare is secondary.

## When Employer Coverage Ends

When you retire or lose employer coverage, you get an 8-month Special Enrollment Period to enroll in Part B without penalty. Don't wait — the clock starts when coverage ends.

## Comparing Employer vs Medicare

Sometimes Medicare Advantage costs less than employer retiree coverage with better benefits. Compare premiums, deductibles, networks, and drug coverage before deciding.

## COBRA and Medicare

COBRA is not considered creditable coverage for Part B purposes. Enroll in Part B before COBRA ends to avoid gaps and penalties.`,
  },
  {
    slug: "what-is-medigap",
    title: "What Is Medigap? Medicare Supplement Insurance Explained",
    metaDescription: "Medigap fills the gaps in Original Medicare. Learn about Plans A-N, enrollment periods, and whether Medigap is right for you.",
    category: "Medicare Basics",
    publishedAt: "2026-03-15",
    excerpt: "Medigap (Medicare Supplement) helps pay coinsurance, deductibles, and copays that Original Medicare doesn't cover.",
    content: `## What Medigap Covers

Medigap policies help pay out-of-pocket costs under Original Medicare — copayments, coinsurance, and deductibles. Plans are standardized (Plans A through N) with the same benefits regardless of insurer.

## Medigap vs Medicare Advantage

You cannot have both Medigap and Medicare Advantage. Medigap works only with Original Medicare. It's ideal if you want provider freedom and predictable costs.

## Enrollment Period

Your Medigap Open Enrollment Period is the 6 months starting when you're 65 and enrolled in Part B. During this window, insurers cannot deny coverage or charge more due to health conditions.

## Costs

Medigap premiums range from $100-300+/month depending on plan letter, age, and location. Combined with Part B and Part D, total costs may exceed Medicare Advantage.`,
  },
  {
    slug: "medicare-star-ratings",
    title: "Medicare Star Ratings: How to Use Them When Choosing a Plan",
    metaDescription: "Medicare rates plans 1-5 stars based on quality and performance. Learn what star ratings mean and how to factor them into your decision.",
    category: "Medicare Basics",
    publishedAt: "2026-03-20",
    excerpt: "CMS assigns 1-5 star ratings to Medicare Advantage plans based on quality measures, member satisfaction, and customer service.",
    content: `## What Star Ratings Measure

Medicare evaluates plans on clinical quality, member experience, customer service, and plan performance. Ratings range from 1 star (poor) to 5 stars (excellent).

## Why Ratings Matter

Plans with 4+ stars may offer enhanced benefits or rebates. High-rated plans tend to have better care coordination and fewer complaints.

## How to Check Ratings

Visit Medicare.gov/plan-compare or ask your agent. Ratings are updated annually each fall before AEP.

## Ratings Aren't Everything

A 5-star plan isn't right if your doctors aren't in-network or your drugs aren't covered affordably. Use ratings as one factor alongside your personal healthcare needs.`,
  },
  {
    slug: "medicare-open-enrollment-period",
    title: "Medicare Advantage Open Enrollment Period (MA OEP)",
    metaDescription: "January 1 – March 31 is the Medicare Advantage Open Enrollment Period. Learn what changes you can make and when.",
    category: "Enrollment",
    publishedAt: "2026-03-25",
    excerpt: "If you're already in a Medicare Advantage plan, MA OEP gives you one chance to switch plans or return to Original Medicare.",
    content: `## MA OEP Dates

January 1 through March 31 each year. Available only if you're already enrolled in a Medicare Advantage plan as of January 1.

## What You Can Do

Switch to a different Medicare Advantage plan, or return to Original Medicare and join a Part D plan. You get one change during this period.

## What You Cannot Do

You cannot enroll in Medicare Advantage for the first time during MA OEP (use AEP instead). You cannot switch Part D plans unless returning to Original Medicare.

## When Changes Take Effect

Changes made during MA OEP take effect the first of the month after your request is received.`,
  },
  {
    slug: "medicare-vision-hearing-coverage",
    title: "Medicare Vision and Hearing Coverage: What's Included?",
    metaDescription: "Original Medicare offers limited vision and hearing coverage. Learn how Medicare Advantage plans fill these gaps for seniors.",
    category: "Cost & Benefits",
    publishedAt: "2026-04-01",
    excerpt: "Vision and hearing are largely uncovered by Original Medicare, but many Medicare Advantage plans include these benefits.",
    content: `## Vision Under Original Medicare

Original Medicare covers eye exams only for diabetes or cataract surgery — not routine vision care or eyeglasses.

## Vision in Medicare Advantage

Many MA plans include annual eye exams and allowances ($100-300/year) for eyeglasses or contact lenses.

## Hearing Under Original Medicare

Original Medicare covers diagnostic hearing exams if ordered by a doctor but not hearing aids, which cost $1,000-4,000+ per pair.

## Hearing in Medicare Advantage

An increasing number of plans cover hearing exams and partial hearing aid costs. Check annual allowances and participating audiologists.`,
  },
  {
    slug: "special-enrollment-periods",
    title: "Medicare Special Enrollment Periods (SEPs) Explained",
    metaDescription: "Life changes can trigger a Special Enrollment Period for Medicare. Learn the qualifying events and enrollment windows.",
    category: "Enrollment",
    publishedAt: "2026-04-05",
    excerpt: "Moved? Lost coverage? Retired? You may qualify for a Special Enrollment Period to enroll in or change Medicare plans outside normal windows.",
    content: `## Common SEP Triggers

Moving outside your plan's service area, losing employer coverage, being released from incarceration, or gaining/losing Medicaid eligibility all trigger SEPs.

## Moving SEP

If you move to a new address, you get 2 months before and 2 months after the move to switch plans. Your current plan may not serve your new area.

## Losing Coverage SEP

When employer or union coverage ends, you have 2 months after coverage ends to enroll in Part B and/or a Medicare plan without penalty.

## Dual Eligible SEP

Beneficiaries with both Medicare and Medicaid can change plans once per quarter during the first 9 months of the year.`,
  },
  {
    slug: "medicare-advantage-hmo-vs-ppo",
    title: "Medicare Advantage HMO vs PPO: What's the Difference?",
    metaDescription: "Compare HMO and PPO Medicare Advantage plans. Understand networks, referrals, costs, and flexibility to choose the right plan type.",
    category: "Medicare Basics",
    publishedAt: "2026-04-10",
    excerpt: "HMO plans require in-network care and referrals; PPO plans offer more flexibility to see out-of-network providers at higher cost.",
    content: `## HMO Plans

Health Maintenance Organization plans require you to use in-network providers (except emergencies). You typically need a primary care physician referral to see specialists. HMOs usually have lower premiums and copays.

## PPO Plans

Preferred Provider Organization plans let you see any provider, but you pay less in-network. No referrals needed for specialists. PPOs cost more but offer flexibility — ideal for snowbirds or frequent travelers.

## Cost Differences

HMO copays are generally lower. PPO out-of-network care costs 30-50% more than in-network. Compare total annual costs, not just premiums.

## Choosing Between Them

If all your doctors are in-network and you rarely travel, an HMO may save money. If you want flexibility or split time between states, a PPO is usually better.`,
  },
  {
    slug: "medicare-snp-plans",
    title: "What Are Medicare Special Needs Plans (SNPs)?",
    metaDescription: "Special Needs Plans serve beneficiaries with chronic conditions, dual eligibility, or institutional needs. Learn if you qualify.",
    category: "Medicare Basics",
    publishedAt: "2026-04-15",
    excerpt: "SNPs tailor benefits and care coordination for specific populations — chronic conditions, Medicaid eligibility, or nursing home residents.",
    content: `## Types of SNPs

Chronic Condition SNPs (C-SNPs) serve people with diabetes, heart disease, or other chronic illnesses. Dual Eligible SNPs (D-SNPs) serve those with both Medicare and Medicaid. Institutional SNPs (I-SNPs) serve nursing home residents.

## Enhanced Benefits

SNPs provide targeted care management, specialized provider networks, and benefits designed for the population they serve. D-SNPs often have $0 premiums and reduced copays.

## Eligibility

You must meet the plan's specific eligibility criteria. C-SNPs require a qualifying diagnosis. D-SNPs require Medicaid enrollment. Eligibility is verified at enrollment and periodically.

## Finding SNPs

Not all areas have SNPs. Check Medicare.gov or ask a licensed agent about SNPs available in your ZIP code.`,
  },
  {
    slug: "medicare-otc-benefits",
    title: "Medicare OTC Benefits: Free Health Products for Seniors",
    metaDescription: "Many Medicare Advantage plans include quarterly OTC allowances for vitamins, pain relievers, and health supplies. Learn how to use them.",
    category: "Cost & Benefits",
    publishedAt: "2026-04-20",
    excerpt: "Over-the-counter allowances give you $50-150 per quarter to spend on health products at participating pharmacies.",
    content: `## What OTC Benefits Cover

OTC allowances cover health-related products without a prescription: vitamins, pain relievers, allergy medicine, first aid supplies, dental care items, and more.

## How They Work

Most plans provide a quarterly allowance ($50-150) loaded onto a prepaid card or catalog. Unused amounts typically don't roll over to the next quarter.

## Where to Shop

Participating retailers include CVS, Walgreens, Walmart, and mail-order catalogs. Each plan has its own approved product list.

## Maximizing Your Benefit

Review your plan's OTC catalog each quarter. Stock up on essentials before the quarter ends. Some plans allow online ordering for home delivery.`,
  },
  {
    slug: "medicare-cost-comparison-tips",
    title: "7 Tips to Compare Medicare Plan Costs and Save Money",
    metaDescription: "Practical tips to compare Medicare plans and reduce your healthcare costs. Premiums aren't the only factor — look at total annual spending.",
    category: "Cost & Benefits",
    publishedAt: "2026-04-25",
    excerpt: "The cheapest premium isn't always the cheapest plan. Compare total costs including copays, deductibles, and drug tiers.",
    content: `## 1. Calculate Total Annual Cost

Add premiums, deductibles, expected copays, and drug costs. A $0 premium plan with high copays may cost more than a $30/month plan with lower copays.

## 2. Check Your Drug Formulary

Enter every medication into Medicare.gov's plan finder. A drug on Tier 1 ($5) vs Tier 3 ($47) makes a huge annual difference.

## 3. Verify Doctor Networks

Out-of-network care costs significantly more. Confirm every doctor and specialist is in-network before enrolling.

## 4. Compare Out-of-Pocket Maximums

This is your financial safety net. Plans with lower maximums protect you from catastrophic costs.

## 5. Factor In Extra Benefits

Dental, vision, and OTC benefits have real dollar value. A plan with $1,500 dental coverage may offset a higher premium.

## 6. Review Annually

Plans change every year. What was cheapest last year may not be cheapest this year.

## 7. Get Free Agent Help

Licensed agents compare all plans in your area at no cost and can model your specific costs.`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.category === category);
}

export function getAllPostSlugs(): string[] {
  return BLOG_POSTS.map((p) => p.slug);
}
