// Blog articles. Body is a small Markdown subset rendered by lib/blog-html.js:
// "## " / "### " headings, paragraphs, "- " and "1. " lists, | tables |, ``` code blocks, `code`, **bold**, [text](url).
// Facts must come from the case studies / truth sheet only. No client or company names.

export const blogPosts = {
  "is-my-software-quote-fair": {
    title: "Is This Software Quote Fair? How to Check It Without a Technical Background",
    seoTitle: "Is This Software Quote Fair? How to Check It Yourself",
    description:
      "Got a software quote you can't judge? Compare what's included, work out the hourly rate, spot red flags and copy the 12 questions to send back.",
    keywords: ["is my software quote fair", "how to compare software development quotes", "software quote red flags", "software development quote checklist", "questions to ask a software agency"],
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    readMinutes: 9,
    icon: "fact_check",
    related: [
      ["/services/technical-founder-partner", "Technical partner for non-technical founders"],
      ["/services/fractional-cto", "Fractional CTO for startups"],
      ["/blog/build-saas-mvp-non-technical-founder", "How to build a SaaS MVP without a technical co-founder"],
      ["/blog/technical-cofounder-vs-fractional-cto", "Technical co-founder vs fractional CTO"],
      ["/blog/fractional-cto-cost", "What a fractional CTO costs in 2026"],
    ],
    answer:
      "A software quote is fair when it says exactly what you'll get, what is left out, who will do the work and who owns the code, at a rate that is normal for that kind of company. You can check most of that without being technical. Don't start with the total. Start with what the total covers.",
    body: `I've delivered 100+ client projects over 12+ years, including work I owned from the first client call through to production. The quotes that go wrong are rarely the ones with the highest number. They're the ones where nobody wrote down what was missing.

## Why are software quotes so different?
Because each company is pricing a different project. You sent one brief, but each one filled the gaps in its own way.

The spread can be large. Rocking Tech, a UK agency, says three UK agencies can quote [£28,000, £65,000 and £110,000 on the same brief](https://rockingtech.co.uk/blog/why-uk-software-quotes-vary-4x-on-the-same-brief). That's one agency's view, not a market survey, but the reasons behind it are easy to recognise:

- One quote covers only the screens. Another includes the admin side, testing and launch.
- One plans for two senior developers. Another plans for one junior.
- One adds money for risk. Another plans to charge you when the risk turns up.

Early numbers are also uncertain by nature. In 1981 the software engineer Barry Boehm put first estimates at anywhere from [a quarter to four times the final cost](https://www.raftlabs.com/blog/how-to-read-a-software-development-estimate). Those limits were his judgement, not measured data, but the lesson holds: an exact price for a vague idea is a guess.

## How do I compare two software quotes properly?
Put them side by side and mark every line as **included**, **extra** or **not mentioned**. Treat "not mentioned" as "not included" until they confirm it in writing.

| Check this line | Why it matters |
| **Design** | Is someone designing the screens, or are you expected to supply them? |
| **Admin side** | You'll need a way to manage users, orders and content |
| **Testing** | Who checks it works before your customers do? |
| **Moving your data** | Old spreadsheets and systems take time to bring across |
| **Payments, email and other services** | Each connection is real work, and some have monthly fees |
| **Launch and hosting setup** | Someone has to put it live and keep backups |
| **Security basics** | Login, permissions and protection of customer data |
| **Fixes after launch** | How long are bugs fixed for free? |
| **Ownership** | Is the code yours, in your account, in writing? |

### A worked example
These numbers are made up to show the method.

| Part of the quote | Quote A | Quote B | Quote C |
| **Price on the page** | $38,000 | $62,000 | $95,000 |
| **Design** | Extra: $6,000 | Extra: $6,000 | Included |
| **Admin side** | Extra: $9,000 | Included | Included |
| **Testing** | Extra: $6,000 | Included | Included |
| **Launch setup** | Extra: $3,000 | Included | Included |
| **3 months of fixes** | Extra: $4,500 | Included | Included |
| **Real price** | **$66,500** | **$68,000** | **$95,000** |

Quote A looked $24,000 cheaper than Quote B. Once everything is counted, the gap is $1,500. Now you're choosing between two teams, not two prices.

## How do I know if the price itself is reasonable?
Ask how many hours are planned, then divide the price by the hours. That gives you the real hourly rate.

In the example, say A plans 475 hours, B plans 620 and C plans 640. That's **$80, $100 and about $148 an hour**. Then compare each rate with what that kind of company usually charges:

| Who does the work | Published rate | Source |
| US or UK boutique company | $150–250 an hour | [RaftLabs](https://www.raftlabs.com/blog/software-development-consulting-rates) |
| Independent freelancer | $75–150 an hour | [RaftLabs](https://www.raftlabs.com/blog/software-development-consulting-rates) |
| Eastern European company | $50–120 an hour | [RaftLabs](https://www.raftlabs.com/blog/software-development-consulting-rates) |
| Indian company | $25–75 an hour | [RaftLabs](https://www.raftlabs.com/blog/software-development-consulting-rates) |
| UK agency, senior and director time | £100–135 an hour | [Rocking Tech](https://rockingtech.co.uk/blog/why-uk-software-quotes-vary-4x-on-the-same-brief), citing BenchPress 2025 |

**How to read this table:** these companies sell software work themselves, so use the figures as a guide, not a rule. A rate outside the range isn't proof of a bad deal. It's a reason to ask why.

- **Rate looks low?** Ask who will do the work and how senior they are.
- **Rate looks high?** Ask what that team does that a cheaper one wouldn't.
- **They won't share the hours?** On a fixed price that can be normal. Ask for the price of each part instead, so you can see where the money goes.

## What are the red flags in a software quote?
| Red flag | What it usually means |
| One round number, no breakdown | Nobody has worked through the details |
| No list of what's excluded | The extras will arrive later |
| A fixed price after one short call | They're guessing, or have added a large safety margin |
| No mention of testing | You'll be the tester |
| Vague answer on who does the work | The people in the meeting may not be the people building it |
| Most of the money due at the start | You lose your leverage before you see anything working |
| Code stays in their account | Leaving them later becomes difficult |
| They agree with every idea | A good technical person will tell you what to leave out |

One red flag is a question to ask. Three or more, and I'd get another quote.

## Fixed price or paying by the hour: which is fairer?
| Compare | Fixed price | Paying by the hour or month |
| **Works best when** | The scope is small and clear | You'll learn and change as you go |
| **Your risk** | Every change costs extra | The total can grow |
| **Protect yourself with** | A written list of what's in and out | A monthly limit and a weekly report |

For a [first version of your product](/blog/build-saas-mvp-non-technical-founder), I prefer a small fixed first stage: agree the scope, the design and the riskiest part, then price the rest. You spend a little to replace a guess with a plan.

## Who owns the code?
Don't assume you do because you paid for it.

- **In the UK**, the person or company that created the work is the first owner, [unless you agree otherwise in writing](https://www.gov.uk/guidance/ownership-of-copyright-works).
- **In the US**, work ordered from an outside contractor only counts as "made for hire" if it falls into [certain listed categories](https://www.copyright.gov/circs/circ30.pdf) and there's a signed agreement. Ordinary software isn't named on that list.

So ask for a clause that transfers ownership to you, and ask for the code to sit in an account you control from the first day. This is general information, not legal advice. Have a lawyer read the contract.

## What will it cost after launch?
Plan for it now, because the quote usually doesn't mention it. A common rule of thumb is [15 to 20 percent of the build cost each year](https://mecanik.dev/en/posts/software-maintenance-cost/), not counting hosting. The author of that guide warns the first year is often higher. On a $65,000 build, that's **$9,750 to $13,000 a year**.

## 12 questions to send back before you sign
Copy these and send them to every company that quoted, so the answers can be compared.

1. What is not included in this price?
2. What did you assume about our project to reach this number?
3. How many hours, or what price, did you plan for each part?
4. Who will do the work, and how senior are they?
5. How will you test it before we launch?
6. What are the three biggest risks you see?
7. How do you price changes?
8. What will we see working, and when?
9. Which payments are linked to which results?
10. Will we own the code, and will it sit in our account from day one?
11. How long do you fix bugs for free after launch?
12. What will it cost to run and maintain each year?

Good companies answer these easily. How they reply tells you as much as what they say.

## So should you sign?
| What you found | What to do |
| Clear scope, normal rate, good answers | Sign, with payments linked to results |
| Fair rate, but gaps in the scope | Ask for the gaps to be priced in writing |
| Good team, but over your budget | Cut features, not testing |
| Three or more red flags | Get another quote |
| You still can't tell | Ask someone technical who isn't selling you the build |

That last one matters most. The company that wrote the quote can't be the only one checking it. An independent [technical partner for founders](/services/technical-founder-partner) or [fractional CTO](/services/fractional-cto) can read it with you and tell you what they'd question. If they'd also like to build it, ask them to say so first. That includes me: I do both, so I'd tell you upfront.

**Have a quote in front of you?** [Book a free 30-minute call](https://calendly.com/devahsanali/30min) and bring it along. I'll tell you what I'd ask before signing.`,
    faq: [
      { q: "How do I know if a software development quote is fair?", a: "Check that it lists what's included and excluded, who does the work, how it's tested and who owns the code. Then divide the price by the planned hours and compare that rate with similar companies." },
      { q: "Why is one quote three times higher than another?", a: "Usually they cover different work. The higher one may include design, testing, launch and support that the lower one leaves out. Add the missing parts to both before you compare." },
      { q: "Is the cheapest quote always a bad idea?", a: "No. A small team with low overheads can be good value. It's a problem when it's cheap because important work is missing." },
      { q: "How many quotes should I get?", a: "I'd get three. It's enough to see a pattern without spending weeks on calls. Send every company the same brief and the same questions." },
      { q: "Can I negotiate a software quote?", a: "Yes, but negotiate the scope before the rate. Removing a feature you don't need yet saves money without lowering the quality of the rest." },
      { q: "How much should I pay upfront?", a: "Enough to start the first stage, not most of the project. Link the later payments to things you can see working." },
      { q: "What should a software quote include?", a: "The scope, what's excluded, the assumptions, the team, a timeline, testing, how changes are priced, payment stages, ownership and support after launch." },
      { q: "Should I accept a fixed price quote?", a: "It works well when the scope is small and clear. If the idea is still changing, pay for a short planning stage first and fix the price after it." },
      { q: "Who can check a software quote for me?", a: "Someone technical who isn't selling you the build, such as an independent fractional CTO, a technical advisor or a senior engineer you trust." },
      { q: "Can I use ChatGPT to check a quote?", a: "It can help you spot missing items and prepare questions. It doesn't know your business or whether the team is any good, and its price estimates can be wrong. Remove private details before you paste anything." },
      { q: "What if I've already signed a bad quote?", a: "Ask for the missing details in writing now. Get the code into your account, agree what will be shown working next, and don't pay ahead of results." },
    ],
  },
  "php-7-to-8-migration-cost": {
    title: "PHP 7 to 8 Migration Cost in 2026: What You'll Pay and Why",
    seoTitle: "PHP 7 to 8 Migration Cost in 2026: Real Prices",
    description:
      "What a PHP 7 to PHP 8 migration costs in 2026: my estimates by app size, prices other companies publish, UK day rates, and what pushes the cost up.",
    keywords: ["PHP 7 to 8 migration cost", "PHP 8 upgrade cost", "PHP 7.4 to 8 migration", "PHP upgrade cost", "legacy PHP upgrade cost"],
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 8,
    icon: "build",
    related: [
      ["/services/legacy-modernization", "Legacy PHP modernization"],
      ["/services/laravel-upgrade", "Laravel upgrade service"],
      ["/blog/php-8-2-end-of-life", "PHP 8.2 end of life: what to do"],
      ["/blog/laravel-upgrade-cost", "What a Laravel upgrade costs"],
      ["/blog/upgrade-legacy-php-without-downtime", "Upgrading legacy PHP without downtime"],
    ],
    answer:
      "For most business apps, moving from PHP 7 to PHP 8 takes one senior developer between one week and three months of work. The price depends much less on the PHP version than on three things: how much of the code is covered by tests, how many old libraries have to be replaced, and whether the servers and framework have to move at the same time.",
    body: `PHP 7.4 stopped getting security fixes on November 28, 2022 ([php.net](https://www.php.net/eol.php)). If your app still runs on it, every PHP security issue found since then is unpatched on your servers. Below are my own estimates, the prices other companies publish, and what pushes a project from one to the other. I've worked with PHP for 12+ years and led the staged upgrade of a platform serving about a million users.

## Which PHP 8 version should you move to?
Don't stop at PHP 8.0 or 8.1. Both are already [out of security support](https://www.php.net/eol.php). PHP 8.2 ends on December 31, 2026, which I cover in [PHP 8.2 end of life](/blog/php-8-2-end-of-life). Aim for PHP 8.4, which gets security fixes until the end of 2028, or PHP 8.5 if your framework and libraries support it, which lasts until the end of 2029 ([php.net](https://www.php.net/supported-versions.php)). The extra step from 8.2 to 8.4 is small next to the jump from 7 to 8, so do it in the same project.

## What actually changes from PHP 7 to PHP 8?
Most code keeps working. The work sits in a short list of changes that break old code quietly:

| Change | Version | What it breaks |
| Built-in functions throw a TypeError instead of a warning | 8.0 | Code that passed the wrong type and carried on after the warning |
| String to number comparison rules changed | 8.0 | Checks like \`0 == "abc"\`, which used to be true and now aren't |
| Old functions removed (\`create_function\`, \`each\`, and others) | 8.0 | Very old libraries and copy-pasted helpers |
| Passing null to internal functions deprecated | 8.1 | Lots of log noise first, then errors in later versions |
| Dynamic properties deprecated | 8.2 | Classes that add properties on the fly, common in older code |

None of these is hard on its own. The cost comes from finding every place they matter in a codebase nobody fully remembers.

## What drives the cost up?
In rough order of how much they matter:
1. **No automated tests.** The biggest one. Without tests, every important flow (signup, login, checkout, billing) has to be checked by hand at every step. Writing tests for the money paths first often makes the whole job cheaper.
2. **Old libraries.** Packages that never got a PHP 8 release have to be replaced or patched. A handful of these can cost more than the PHP changes themselves.
3. **The framework has to move too.** An old Laravel, Symfony or CodeIgniter version may not run on PHP 8.x at all, so the framework upgrade becomes part of the job. For Laravel, see [what a Laravel upgrade costs](/blog/laravel-upgrade-cost).
4. **Server and OS age.** An old OS may not offer PHP 8 packages, so the hosting moves too. That is its own piece of work with its own risk.
5. **Custom hacks.** Edited vendor files, overridden core classes and clever workarounds break first and need someone to understand them before anything else.
6. **No release process.** No Git workflow, no staging, manual deploys? Set that up first, because every later step depends on it.

## How much does a PHP 7 to 8 migration cost?
**My estimates**, for one senior developer doing the work properly (not a quote):

| App | Typical shape | Effort | Rough cost |
| **Small** | Modern framework, few libraries, some tests | 1–2 weeks | $3k–8k |
| **Medium** | Real business app, 20+ libraries, thin tests | 3–6 weeks | $10k–25k |
| **Large or messy** | Abandoned libraries, no tests, old servers, framework upgrade included | 2–3+ months | $30k+ |

**How I worked these out:** effort in working days, times a senior rate of roughly $600 to $850 a day. A small app at 5 to 10 days comes to about $3k to $8k.

## What do other companies charge?
These are prices companies publish themselves. All of them sell this work, and each one defines the job differently, so use them as a guide.

| Source | Based in | Published price | What it covers |
| [ETHANY](https://www.ethany.com/blog/php-application-upgrade-cost) (Oct 2026) | US | From $3,500 | PHP upgrade of an existing app |
| [Cuanto Labs](https://www.cuantolabs.com/blogs/how-much-does-a-php-upgrade-cost) (Oct 2026) | US | $5,500 | One Laravel or custom app, about 25,000 lines |
| [Cuanto Labs](https://www.cuantolabs.com/blogs/how-much-does-a-php-upgrade-cost) (Oct 2026) | US | From $9,500, after a $950 audit | Older PHP 5 to 7 apps |
| [Accesto](https://accesto.com/blog/how-much-does-it-cost-to-upgrade-php/) (Jan 2026) | Not stated | About €6,000 | Small web app, about 100 hours, one version step |
| [Accesto](https://accesto.com/blog/how-much-does-it-cost-to-upgrade-php/) (Jan 2026) | Not stated | About €24,000 | Larger SaaS, about 400 hours, one version step |
| [Optimum Web](https://www.optimum-web.com/php-version-upgrade-migration/) (Oct 2026) | Moldova | From €2,400 | Laravel or Symfony app, up to about 50,000 lines |
| [Optimum Web](https://www.optimum-web.com/php-version-upgrade-migration/) (Oct 2026) | Moldova | Typically €4,000–12,000 | Legacy or custom PHP, quoted after an audit |

**For the UK**, I'd work from day rates. The median for a contract PHP developer was £450 a day in the six months to December 25, 2026 ([ITJobsWatch](https://www.itjobswatch.co.uk/contracts/uk/php%20developer.do), from only 20 job adverts). At that rate:

| App | Working days | At £450 a day |
| **Small** | 5–10 | £2,250–4,500 |
| **Medium** | 15–30 | £6,750–13,500 |
| **Large** | 40–65 | £18,000–29,250 |

That's one contractor's time only. An agency adds project management and testing, so expect its quote to be higher.

**Not everyone is as quick as my table.** [MobiDev](https://mobidev.biz/blog/php-8-migration-guide) says 3 to 6 weeks for a small maintained app and 2 to 4 months for a mid-size one. [Zunderdog](https://www.zunderdog.com/blog/php-7-to-8-upgrade-plan-timeline-and-cost) says 3 to 8 weeks for a custom app on a maintained framework. If your app has no tests, plan with the longer numbers.

## Should you pay for an audit first?
Yes, unless the app is small and well tested. Published audit prices run from [€390](https://www.optimum-web.com/php-version-upgrade-migration/) to [$1,500](https://www.ethany.com/blog/php-application-upgrade-cost). A good one gives you the list of blocked libraries, the riskiest code, the order of work and a price you can hold someone to. A fixed quote from someone who hasn't seen the code is a guess. These are the [questions to ask before accepting a software quote](/blog/is-my-software-quote-fair).

## What does a given budget actually buy?
- **Around $3k–5k:** an audit plus the upgrade of a small app that already has tests and a modern framework.
- **Around $10k–15k:** a medium app moved to PHP 8.4, the worst libraries replaced, tests written for the money paths, and a staging server set up.
- **$30k and up:** a large legacy app where the framework, the servers and the PHP version all move, done in stages so the business keeps running.

## Upgrade in place, or rewrite?
| | Staged upgrade | Full rewrite |
| Business keeps running | Yes, each stage ships on its own | Old app still needs care while the new one is built |
| Time to first result | Weeks | Months |
| Risk | Small steps, easy to roll back | One big switch-over |
| Best when | The app works and makes money | The core design can't support where the business is going |

Upgrade, in most cases. When I modernized a legacy e-commerce and CRM platform in stages (framework, then PHP, then MySQL), the business kept selling the whole time, load times fell by about 60% and server costs fell by about $6,000 a month.

## What should you do first?
1. Run \`php -v\` on every server and note the framework version.
2. List your libraries and mark the ones with no release in the last two years.
3. Turn on deprecation logging on a copy of the app running PHP 8.x and see what it reports.
4. Get an audit and a staged plan before anyone quotes a fixed number. That is how my [legacy PHP upgrade work](/services/legacy-modernization) starts: you get the risks, the order of work and a fixed price before anything changes.`,
    faq: [
      { q: "How much does it cost to upgrade from PHP 7 to PHP 8?", a: "Roughly $3k–8k for a small app with tests, $10k–25k for a typical business app and $30k+ for a large app with no tests, old libraries and old servers, for one senior developer. Published US prices start at $3,500 to $5,500 for a single app. Tests, libraries and the framework drive the price more than the version number." },
      { q: "How long does a PHP 7 to 8 migration take?", a: "From about a week for a small, tested app to two or three months for a large one that also needs a framework and server upgrade." },
      { q: "Is PHP 7.4 still supported?", a: "No. PHP 7.4 stopped receiving security fixes on November 28, 2022, according to php.net." },
      { q: "Which PHP 8 version should I upgrade to?", a: "PHP 8.4, if your framework and libraries support it. PHP 8.0 and 8.1 are already unsupported, and PHP 8.2 loses security support on December 31, 2026." },
      { q: "Can I go straight from PHP 7.4 to 8.4?", a: "Usually yes for the PHP part, if you test on 8.4 and fix deprecations as you go. The framework often has to move one major version at a time, so plan the steps around it." },
      { q: "Will my app break on PHP 8?", a: "Parts of it might. The usual causes are type errors from internal functions, changed string to number comparisons, removed old functions and libraries with no PHP 8 release." },
      { q: "What does a PHP upgrade cost in the UK?", a: "At the median contract rate of £450 a day (ITJobsWatch, six months to December 25, 2026), about £2,250 to £4,500 for a small app, £6,750 to £13,500 for a medium one and £18,000 to £29,250 for a large one. Agencies usually charge more." },
      { q: "Do I need to upgrade Laravel or my framework too?", a: "Often yes. Older framework versions don't run on newer PHP, so the framework upgrade becomes part of the job and is often the bigger part." },
      { q: "Are there tools that automate a PHP 8 upgrade?", a: "Rector can rewrite a lot of code automatically, and static analysis (PHPStan or Psalm) finds many problems before they reach production. They don't replace abandoned libraries, write tests or upgrade servers, which is where most of the effort sits." },
      { q: "Should I upgrade PHP or rewrite the app?", a: "Upgrade in most cases. A rewrite rebuilds features you already have while the old system still needs maintaining. Rewrite only when the core design can't support where the business is going." },
    ],
  },
  "supabase-multi-tenant-data-isolation": {
    title: "Multi-Tenant Data Isolation in Supabase: How to Stop One Customer Seeing Another's Data",
    seoTitle: "Supabase Multi-Tenant Data Isolation: RLS Done Right",
    description:
      "How to stop one customer seeing another's data in a multi-tenant Supabase app: RLS policies, membership checks, service-role audits and a 30-minute test.",
    keywords: ["supabase multi tenant rls", "multi-tenant data isolation", "supabase tenant isolation", "supabase row level security", "supabase service role key", "is my lovable app secure"],
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readMinutes: 9,
    icon: "verified_user",
    related: [
      ["/services/vibe-coded-app-security-review", "Security review for AI-built apps"],
      ["/services/saas-architecture", "SaaS architecture"],
      ["/services/pre-pilot-technical-review", "Pre-pilot technical review"],
      ["/blog/lovable-app-breaks-with-real-users", "Why Lovable apps break with real users"],
      ["/production-readiness-score", "Free production-readiness score"],
    ],
    answer:
      "In a multi-tenant Supabase app, tenant isolation has to be enforced by the database through Row Level Security, with policies built on the verified user and a membership lookup, never on a tenant ID the browser sends. Application checks are still useful, but if isolation depends on every developer remembering a filter, one missed where clause is a data leak.",
    body: `That's the rule I set on a multi-tenant go-to-market platform built on Supabase and Postgres, where each customer organization's leads, CRM data and campaigns had to stay invisible to every other organization. Below is what that looked like in practice, the mistakes to check for in AI-built apps, and a test you can run this week.

## Why this matters before a pilot or enterprise deal

A serious customer will often ask some version of: "How do you make sure other customers can't see our data?" It shows up in security questionnaires, in pilot agreements and in investor due diligence. "Our code filters by organization" is a weak answer. "The database refuses to return another tenant's rows, and here's how we test it" is a strong one.

With Supabase the stakes are higher than in a classic server-rendered app, because the browser can query the database directly with a public key (the publishable key, called the anon key in older projects). For any table that key can reach, Row Level Security decides which rows come back.

## The three ways to isolate tenants

| Model | How it works | Good for | Watch out for |
| **Shared tables + RLS** (most Supabase apps) | Every row carries \`org_id\`; RLS policies decide which rows each user can see | Most B2B SaaS, from first customer to thousands of tenants | Every table, view, function and storage bucket needs correct policies |
| **Schema per tenant** | Each tenant gets its own Postgres schema | A few large tenants with custom needs | Migrations run N times; harder with Supabase's auto-generated API |
| **Database (project) per tenant** | Each tenant gets its own Supabase project | Regulated customers who demand physical separation | Cost and operations grow with every tenant; cross-tenant reporting is hard |

My default is shared tables with RLS, designed so that one large tenant can be moved to its own database later without a rewrite.

## What I put in place on the GTM platform

**1. RLS on every table the app can reach.** No exceptions for "internal" tables. If the API can expose it, it has RLS on and a policy that names who can read and write.

**2. Policies built on verified identity, never on client input.** A policy that trusts an \`org_id\` sent from the browser is a policy any user can edit. Policies used the verified user from the JWT (\`auth.uid()\`) and checked membership against a table the server controls:

\`\`\`sql
create policy "members read their org's leads"
on leads for select
to authenticated
using (
  exists (
    select 1 from memberships m
    where m.org_id = leads.org_id
      and m.user_id = (select auth.uid())
      and m.revoked_at is null
  )
);
\`\`\`

The \`memberships\` table needs its own RLS policy too: users can read their own rows, and nobody can write to it from the browser.

Roles and tenant claims lived in server-controlled metadata, not in profile fields users can update themselves. (In Supabase, \`user_metadata\` is editable by the user; \`app_metadata\` is not.)

**3. Membership checked, not just claimed.** A JWT claim says what was true when the token was issued. If someone is removed from an organization, their token can stay valid until it expires. Checking the memberships table inside the policy closes that gap.

**4. Authentication, authorization and privileged operations kept apart.** Logging in proves who you are. Policies decide what you can see. Admin actions run through separate, audited paths.

**5. Every service-role path audited.** Requests made with the secret key (the service role key in older projects) skip RLS unless they also carry a user's access token. Background workers and sync jobs often use it, so each of those paths needs its own explicit tenant check in code. On this platform, those paths were audited one by one.

**6. The boundary kept everywhere data moves.** Not just the main tables: relational queries and nested resources, API endpoints, enrichment, CRM sync, campaign sends and async workers. A tenant leak is just as likely in a queued job as in a page.

**7. The awkward cases tested on purpose.** Invites (can a pending invite see data before accepting?), switching organizations, role changes, and revoked memberships. These are easy to miss, because the normal login flow never touches them.

**8. Migrations checked so a new table can't ship unprotected.** A table created with SQL in Supabase starts with RLS off (the dashboard turns it on by default; SQL migrations don't). In your own migration review, look for two more things: views, which skip RLS unless created with \`security_invoker = true\` (Postgres 15+), and \`security definer\` functions, which run with their creator's rights and can skip it too.

The principle behind all of it: tenant isolation must be enforced by the infrastructure, not depend on application-level discipline.

## Mistakes to check for in an AI-built Supabase app

- **RLS switched off "to get it working".** It's a quick way past a failing query during development, and easy to forget afterwards.
- **A policy of \`using (true)\`.** RLS is on, the dashboard looks fine, and every logged-in user can read every row.
- **Tenant ID taken from the request.** The policy compares \`org_id\` to a value the client sends, so changing one number in the browser shows another customer's data.
- **Service role key in the frontend or an edge function without checks.** Anyone who gets that key can read past your RLS policies.
- **Storage buckets forgotten.** Files have their own policies on \`storage.objects\`, and a public bucket serves downloads without checking them. Keep contracts, invoices and exports in private buckets.
- **Views and helper functions added later** without \`security_invoker\` or with \`security definer\`, quietly reopening what the table policies closed.
- **No index on \`org_id\`.** Not a leak, but policies run on every query, and a slow policy tempts people to loosen it. Wrapping \`auth.uid()\` in \`(select ...)\` also lets Postgres evaluate it once per query instead of once per row.

## A 30-minute isolation test you can run this week

1. Create two test organizations, A and B, with one user each. Add a few rows of every kind (records, files, invites) to both.
2. Sign in as user A in the browser. Using the public key and A's session, query every exposed table directly with the Supabase client, without any filter. You should get only A's rows.
3. Try to insert or update a row with B's \`org_id\` as user A. It should fail.
4. Request one of B's files from storage as user A. It should fail.
5. Remove user A from organization A, then try again with the same session. Reads should stop.
6. Open Supabase's Security Advisor and fix anything it flags about RLS.
7. List every place the service role key is used and write down which tenant check protects each one.

If any step returns B's data, treat it as a production incident, not a backlog item.

## What a review costs

For comparison, [ISHIR](https://www.ishir.com/blog/347845/how-much-does-it-cost-to-fix-a-vibe-coded-application-in-2027.htm) (Nov 2026) gives an illustrative budget of $3,000 to $15,000 for a security audit of a small or midsize AI-generated app. A formal web-app penetration test is a different job: about $5,000 to $50,000 according to [Astra](https://www.getastra.com/blog/security-audit/penetration-testing-cost/) (Nov 2026), and £4,750 to £13,500 in the UK by [Stingrai's estimate](https://www.stingrai.io/blog/penetration-testing-cost-uk-2026) (Dec 2026). All three companies sell security or development services, so treat these as guides.

My vibe-coded app security review is a fixed price of $2,500–5,000, depending on the number of tables, roles and background jobs. It covers the isolation test above on your real app, every RLS policy, every service-role path, storage, and a written report with fixes in the order I'd make them. For a product heading into a pilot, enterprise deal or raise, the pre-pilot technical review ($2,500–5,000) includes the same isolation checks alongside the rest of the production-readiness picture.

Not ready for a review? Start with the free [Production-Readiness Score](/production-readiness-score): 15 checks, a score out of 100, and your gaps in order. No sign-up.`,
    faq: [
      { q: "What is Row Level Security in Supabase?", a: "Row Level Security (RLS) is a Postgres feature that decides, row by row, what each user can read or change. Supabase relies on it because the browser queries the database directly with a public key; RLS policies are what stop one user reading another's data." },
      { q: "Is the Supabase anon key safe to expose?", a: "Yes, it's designed to be public, but only if RLS is on and correctly written for every exposed table. The secret key (service role key in older projects) is different: it can bypass RLS and must never reach the browser. Supabase says the older anon and service role keys are being deprecated in early 2027, so plan the move to publishable and secret keys." },
      { q: "Is RLS enough for multi-tenant isolation on its own?", a: "It's the foundation, not the whole job. You also need tenant checks on every service-role path (workers, webhooks, sync jobs), storage policies, safe views and functions, and tests for invites, role changes and removed members." },
      { q: "Should I store the tenant ID in the JWT?", a: "It's fine as a speed-up, as long as it lives in server-controlled app_metadata, not user-editable metadata. Still check membership in the policy, because a claim stays in the token until it expires, even after someone is removed." },
      { q: "Shared tables, schema per tenant or database per tenant?", a: "For most B2B SaaS, shared tables with RLS. Move a tenant to its own database only when a contract or regulation asks for it, and design org_id into every table from the start so that move doesn't need a rewrite." },
      { q: "Why does my Supabase table have RLS disabled?", a: "Tables created through SQL or migrations start with RLS off; the dashboard table editor enables it by default. Add alter table ... enable row level security to every migration and check with Security Advisor." },
      { q: "Do Supabase views respect RLS?", a: "Not by default. A view runs with its creator's rights, which usually skips RLS. On Postgres 15+, create views with security_invoker = true so the caller's policies apply." },
      { q: "Do RLS policies slow down queries?", a: "They can, because they run on every query. Index the columns policies filter on (usually org_id and user_id), and wrap auth.uid() in a select so it's evaluated once per query." },
      { q: "My app was built with Lovable, Bolt or Cursor. Is it likely to have isolation problems?", a: "It can be, so test it instead of guessing. Check for RLS switched off during development, using (true) policies, tenant IDs taken from the client, and unprotected storage. The 30-minute test above will tell you quickly." },
      { q: "What do enterprise security questionnaires ask about tenant isolation?", a: "Usually how customer data is separated, who on your team can access it, how access is logged, and how you'd detect and report exposure. Being able to describe database-enforced isolation and show a repeatable test answers the first and hardest part." },
      { q: "How long does fixing tenant isolation take?", a: "For a typical early-stage app, finding the gaps takes days, not weeks. Fixes depend on how many tables, roles and background jobs touch customer data; most are policy changes and migration rules, not a rebuild." },
      { q: "Will you need access to production data?", a: "No. I sign an NDA, work with least-privilege, read-only access where possible, and prefer a staging copy. Your code and data stay yours and aren't put into third-party AI tools without your agreement. See privacy." },
    ],
  },
  "php-8-2-end-of-life": {
    title: "PHP 8.2 End of Life: What to Do, by Laravel Version",
    seoTitle: "PHP 8.2 End of Life (Dec 31, 2026): What to Do",
    description:
      "PHP 8.2 security fixes end on December 31, 2026. Which PHP version to move to for Laravel 11, 12 and 13, what breaks, and how to switch safely.",
    keywords: ["PHP 8.2 end of life", "PHP 8.2 EOL", "PHP 8.2 to 8.4 upgrade", "Laravel PHP 8.2 end of life", "Laravel 12 PHP version", "PHP 8.4 breaking changes"],
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    readMinutes: 7,
    icon: "build",
    related: [
      ["/services/laravel-upgrade", "Laravel upgrade service"],
      ["/blog/upgrade-legacy-php-without-downtime", "Upgrading legacy PHP/Laravel without downtime"],
      ["/blog/laravel-upgrade-cost", "What a Laravel upgrade costs"],
      ["/production-readiness-score", "Free production-readiness score"],
    ],
    answer:
      "PHP 8.2 security support ends on December 31, 2026. Your app won't stop working, but the PHP project won't fix new holes in it. For most Laravel apps, move to PHP 8.4, which gets security fixes until the end of 2028. On Laravel 12 it's usually a PHP-only change. On Laravel 11, the framework needs upgrading too.",
    body: `Nothing breaks on January 1. That's the awkward part, because it makes this easy to forget until a security scan or a customer questionnaire brings it up.

It's also a much smaller job than most upgrades if you're on Laravel 12. So first work out which case you're in.

## What to do for your Laravel version
| You're on | PHP it supports | Laravel security fixes | What I'd do |
| **Laravel 10** | 8.1 to 8.3 | Ended February 4, 2025 | Upgrade Laravel in steps. PHP 8.3 is as far as this version goes |
| **Laravel 11** | 8.2 to 8.4 | Ended March 12, 2026 | Move to PHP 8.4 now, then go to Laravel 13 |
| **Laravel 12** | 8.2 to 8.5 | Until February 24, 2027 | Move to PHP 8.4 now, plan Laravel 13 for early 2027 |
| **Laravel 13** | 8.3 to 8.6 | Until March 17, 2028 | You can't be on 8.2. Check your workers and cron anyway (see below) |

These come from [Laravel's support table](https://laravel.com/docs/13.x/releases). If you're on Laravel 9 or older, PHP 8.2 isn't your main problem. Start with [whether your version is still supported](/blog/is-laravel-8-still-supported).

Laravel 11 is the case I'd worry about most. From January, both layers are unpatched at the same time, the framework and the language.

## Which PHP version should you move to?
| PHP | Security fixes until | My view |
| **8.2** | December 31, 2026 | Leave |
| **8.3** | December 31, 2027 | Only if a package blocks 8.4. You'd be doing this again in a year |
| **8.4** | December 31, 2028 | The default choice. Two years old, and packages have had time to catch up |
| **8.5** | December 31, 2029 | Good if you're on Laravel 12 or 13 and your packages allow it |
| **8.6** | December 31, 2030 | Released in November 2026. I'd let it settle before putting a business on it |

The dates are from [php.net's supported versions page](https://www.php.net/supported-versions.php). You don't have to stop at every version on the way. PHP isn't like Laravel here: going from 8.2 straight to 8.4 is fine, as long as you read the migration notes for both 8.3 and 8.4.

## Check who actually patches your PHP
Before you call it an emergency, find out where your PHP comes from. "End of life" means the PHP project stops. Your Linux distribution may not.

Debian 12 ships PHP 8.2 as its own package, and Debian backports security fixes to it. [Debian's long-term support](https://wiki.debian.org/LTS) for that release runs to June 30, 2028. If you installed PHP from Debian's own repository and you apply updates, you have more time than the php.net date suggests.

That doesn't help if you use the official Docker images, a third-party repository or a version you compiled yourself. Those follow the PHP project. And it doesn't stop packages from dropping 8.2, so I'd still plan the move. You just get to do it calmly.

## What breaks going from 8.2 to 8.4
Usually less than people expect. This isn't the jump from PHP 7 to 8. These are the ones I'd check first:
- **Implicit nullable parameters.** Code like function send(User $user = null) is deprecated in 8.4 and should be ?User $user = null. It still runs, but an old codebase can have hundreds of them, and the notices can flood your logs.
- **Extensions that left PHP core.** IMAP, OCI8, PDO_OCI and PSpell moved out of PHP in 8.4. If your app reads mailboxes or talks to Oracle, this is the one that will stop you. Check it before anything else.
- **Other compiled extensions.** Redis, Imagick and similar need a build for the new version. The code can be perfect and the server still won't start properly.
- **get_class() with no arguments.** Deprecated in 8.3. Easy to fix, common in older code.
- **exit() and die().** In 8.4 they behave more like normal functions, so passing them odd types can now raise an error.

The full lists are in the PHP manual for [8.3](https://www.php.net/manual/en/migration83.php) and [8.4](https://www.php.net/manual/en/migration84.php).

A deprecation isn't a failure. Fix the ones in your own code, and don't hold up the upgrade because a package is noisy.

## How to do it without a bad evening
1. **List every place PHP runs.** The website, queue workers, scheduled jobs, the build pipeline, that one admin script on another server. They can each be on a different version.
2. **Ask Composer what's in the way.** Run composer why-not php 8.4 and it lists the packages that won't allow it. This gives you the real size of the job in about a minute.
3. **Look for a pinned version.** If composer.json has a platform setting for PHP, Composer believes that number, not your server. Update it, or your checks mean nothing.
4. **Run your tests on both versions.** Add 8.4 to the build next to 8.2, and keep both green until you've switched.
5. **Install 8.4 next to 8.2.** Don't replace it. Switch the site over by pointing the web server at the new one, so going back is a config change and not a reinstall.
6. **Restart the workers.** Queue workers are long-running processes. They stay on the old PHP until someone restarts them.
7. **Watch it for a few days, then remove 8.2.** Compare error rates and response times with the week before.

## The mistake I'd look for first
The website gets upgraded and everything else stays behind. php -v on the command line shows one version, the web server uses another, and cron calls a full path to a third.

It works until a job uses code the old version can't run. Then it fails in the background, where nobody is looking. So check the version from inside each one: a web request, a queued job and a scheduled task. Three checks, and you know.

## How big a job is this?
On Laravel 12 with decent tests and maintained packages, it's a small piece of work, and most of it is checking. It grows when there are no tests, when a package has been abandoned, or when the server's operating system is too old for the new PHP.

On Laravel 10 or 11 you're really buying a framework upgrade with a PHP upgrade inside it. I've written up [what a Laravel upgrade costs](/blog/laravel-upgrade-cost), with ranges by app size.

If the app is large and can't go down, do it in stages. That's how I led the upgrade of an old e-commerce platform serving about a million users: load times dropped by about 60% and server costs by about $6,000 a month, with no downtime under traffic spikes. The approach is in [upgrading legacy PHP without downtime](/blog/upgrade-legacy-php-without-downtime).

## If you only have an hour this week
1. Run php -v on the server and php artisan --version in the app.
2. Check whether PHP came from your distribution or somewhere else.
3. Run composer why-not php 8.4 and save the output.
4. Write down who owns this and a date.

That turns a vague worry into a scoped task. If the list from step 3 is long, or nobody wants to own step 4, that's what my [Laravel upgrade service](/services/laravel-upgrade) is for. It starts with an audit, and you get a staged plan and a fixed price before any code changes.`,
    faq: [
      { q: "When does PHP 8.2 reach end of life?", a: "December 31, 2026. Active support, meaning regular bug fixes, already ended on December 31, 2024. After the end of 2026 the PHP project no longer releases security fixes for 8.2 ([php.net](https://www.php.net/supported-versions.php))." },
      { q: "Will my site stop working when PHP 8.2 reaches end of life?", a: "No. PHP 8.2 keeps running exactly as before. The change is that new security holes found in it won't be fixed by the PHP project, and hosts and packages will gradually drop it." },
      { q: "Should I upgrade from PHP 8.2 to 8.3, 8.4 or 8.5?", a: "PHP 8.4 for most apps. It gets security fixes until December 31, 2028 and has been out for two years. PHP 8.3 only lasts until the end of 2027. PHP 8.5 lasts until the end of 2029 and is a good choice on Laravel 12 or 13 if all your packages support it." },
      { q: "Can I go straight from PHP 8.2 to 8.4?", a: "Yes. You don't need to run 8.3 in between. Read the migration notes for both 8.3 and 8.4, because the changes from both apply." },
      { q: "Does Laravel 12 support PHP 8.4?", a: "Yes. Laravel 12 supports PHP 8.2 to 8.5, so you can change the PHP version without changing Laravel. Laravel 12 itself gets security fixes until February 24, 2027." },
      { q: "Does Laravel 11 work with PHP 8.4?", a: "Yes, Laravel 11 supports PHP 8.2 to 8.4. But Laravel 11's own security fixes ended on March 12, 2026, so a newer PHP only solves half the problem. Plan the move to Laravel 13." },
      { q: "Can I run Laravel 13 on PHP 8.2?", a: "No. Laravel 13 needs PHP 8.3 or newer and supports versions up to 8.6." },
      { q: "Is PHP 8.2 on Debian 12 still patched after 2026?", a: "Debian backports security fixes to its own PHP 8.2 package, and long-term support for Debian 12 runs to June 30, 2028. This applies only if you installed PHP from Debian's repository and keep the server updated. It doesn't cover the official Docker images or third-party repositories." },
      { q: "How do I check which packages block PHP 8.4?", a: "Run composer why-not php 8.4 in the project. It lists every installed package whose requirements don't allow that version. Then check the compiled extensions on the server separately, such as Redis or Imagick." },
      { q: "What are the main breaking changes in PHP 8.4?", a: "The ones most likely to affect a business app are the IMAP, OCI8, PDO_OCI and PSpell extensions moving out of PHP core, and exit() and die() handling types more strictly. Implicitly nullable parameters are deprecated, which still works but can fill your logs." },
      { q: "Is it safe to stay on PHP 8.2 for a few more months?", a: "It depends on the app. An internal tool with a few users can wait for a planned slot. A public app that takes payments or stores personal data should move soon, unless your Linux distribution is still patching your PHP package." },
    ],
  },

  "is-laravel-8-still-supported": {
    title: "Is Laravel 8 Still Supported? What That Actually Means for Your App",
    seoTitle: "Is Laravel 8 Still Supported? What It Means in 2026",
    description:
      "Laravel 8 lost security support in January 2023, and every PHP version it runs on is end of life too. What that means in practice, and what to do first.",
    keywords: ["Laravel 8 end of life", "is Laravel 8 still supported", "Laravel 8 security support", "Laravel 8 PHP 8.1", "Laravel 8 to 9 upgrade", "Laravel EOL"],
    datePublished: "2026-12-19",
    dateModified: "2026-12-25",
    readMinutes: 5,
    icon: "lock",
    related: [
      ["/services/laravel-upgrade", "Laravel upgrade service"],
      ["/blog/laravel-upgrade-cost", "What a Laravel 8 upgrade costs"],
      ["/production-readiness-score", "Free production-readiness score"],
    ],
    answer:
      "No. Laravel 8 stopped getting security fixes on January 24, 2023, and every PHP version it runs on (7.3 to 8.1) is end of life too, PHP 8.1 since December 31, 2025. Your app still works, but nobody upstream fixes new holes in either layer. Plan the upgrade now, while it's a project and not an emergency.",
    body: `Short version: no, and it hasn't been for almost four years.

Laravel gives each major version 18 months of bug fixes and two years of security fixes. Laravel 8 came out in September 2020, so its security fixes ended on January 24, 2023 ([Laravel's own release table](https://laravel.com/docs/8.x/releases)). Since then, if someone finds a hole in Laravel 8, it stays open unless you patch it yourself.

## It's not just the framework
This is the part people miss. Laravel 8 officially runs on PHP 7.3 up to 8.1. It doesn't support 8.2. So even if you've kept PHP as new as Laravel 8 allows, you're on PHP 8.1, and PHP 8.1 lost security support on December 31, 2025 ([PHP's end-of-life list](https://www.php.net/eol.php)). On PHP 7.4 it's been unpatched since November 2022.

So it's two layers with no security fixes, sitting on top of each other. Usually on a server OS that's getting old too.

## "But the app works fine"
It does. That's what makes this easy to put off.

I've worked on a few systems like this. The pattern is always similar. Nothing is on fire. The site loads, orders come in. But every small change takes longer than it should, because a package won't update, or the fix you want needs a newer PHP, or nobody wants to touch the deploy because the last time it broke checkout. On one older e-commerce platform I worked on, the outdated stack was a big part of why every release felt risky. Once we upgraded in stages, the team got their confidence back, and pages got about 60% faster along the way.

End of life rarely shows up as one big incident. It's a slow tax on everything you try to do.

## What "unsupported" means day to day
- **New vulnerabilities don't get fixed upstream.** Not in Laravel 8, not in PHP 8.1 or older.
- **Packages move on without you.** Most maintained packages have dropped Laravel 8, so you're stuck on old versions of them too, with their own unfixed bugs.
- **Security reviews and customers start asking.** If you sell to bigger companies, a questionnaire asking "are all your frameworks supported?" is coming. "No" is an awkward answer.
- **Hosting gets harder.** Managed hosts and newer server images drop old PHP versions, so one day a routine server move turns into an upgrade project anyway.

## When it's OK to wait a little
I'm not going to pretend every Laravel 8 app needs to be upgraded this week. If it's an internal tool behind a VPN, with a handful of staff users and no payments or personal data, the risk is lower and you can plan it calmly over a quarter.

If the app is public, takes payments or stores customer data, I'd treat it as overdue. Paid extended-support services exist for old PHP and Laravel and can buy you a few months, but they're a bridge. You still have to cross.

## And don't stop at Laravel 11
Quick warning, because I see this in quotes a lot: "upgrade Laravel 8 to 11." Laravel 11 went end of life on March 12, 2026. Laravel 12 only has security fixes until February 2027 ([current support dates](https://laravel.com/docs/13.x/releases)). If you're doing the work, go to Laravel 13, which needs PHP 8.3 or newer. You still go one version at a time, starting with Laravel 8 to 9, then 10, 11, 12 and 13. I wrote up [what a Laravel 8 upgrade really costs](/blog/laravel-upgrade-cost) if you want numbers.

## Your options compared
| Option | Security fixes | Fits when | Watch out for |
| **Stay on Laravel 8** | None since January 24, 2023 | Internal tool behind a VPN, no payments or personal data | Packages and hosts keep dropping it |
| **Paid extended support** | Vendor patches, for a while | You need a few months to plan the upgrade | A bridge, not a fix; the ecosystem still moves on |
| **Upgrade to Laravel 11** | Ended March 12, 2026 | Never as a target | You land on another unsupported version |
| **Upgrade to Laravel 12** | Until February 24, 2027 | A step on the way to 13 | About a year of cover, then you upgrade again |
| **Upgrade to Laravel 13** | Into 2028 | Almost any production app | Needs PHP 8.3+, often a server upgrade too |

Dates are from [Laravel's support table](https://laravel.com/docs/13.x/releases).

## What I'd do this month
1. Run php artisan --version and php -v on production so you know exactly where you are.
2. Open composer.json and note any package with no release in the last two years. Those are your real risks, more than Laravel itself.
3. Write down the three flows that make you money (signup, checkout, billing, whatever yours are). Those need tests before anything else changes.
4. Run the free [Production-Readiness Score](/production-readiness-score) to see how safe your release process is. An upgrade on top of a shaky deploy is where things go wrong.
5. Get the upgrade scoped. I do this as the first step of my [Laravel upgrade service](/services/laravel-upgrade): versions, packages, servers, a staged plan and a fixed price before any code changes.`,
    faq: [
      { q: "When did Laravel 8 reach end of life?", a: "Bug fixes ended on July 26, 2022 and security fixes ended on January 24, 2023. Since then Laravel 8 gets no fixes of any kind ([Laravel's release table](https://laravel.com/docs/8.x/releases))." },
      { q: "Can I run Laravel 8 on PHP 8.2 or 8.3?", a: "Not officially. Laravel 8 supports PHP 7.3 to 8.1, and PHP 8.1 itself lost security support on December 31, 2025." },
      { q: "Which Laravel version should I upgrade to?", a: "Laravel 13. Laravel 11 is already end of life and Laravel 12 only gets security fixes until February 2027." },
      { q: "Is it dangerous to keep running Laravel 8?", a: "It depends on what the app does. A public app that takes payments or stores personal data carries real risk, because new vulnerabilities in Laravel 8 and its PHP versions won't be fixed upstream. An internal tool behind a VPN can wait a little longer, but should still be planned." },
      { q: "When did Laravel 8 stop getting bug fixes?", a: "Bug fixes ended on July 26, 2022, and security fixes ended on January 24, 2023, following Laravel's policy of 18 months of bug fixes and two years of security fixes per major release." },
      { q: "Is PHP 8.1 still supported?", a: "No. According to php.net's supported versions list, PHP 8.1 reached the end of security support on December 31, 2025. PHP 7.4 has been unsupported since November 28, 2022 ([php.net](https://www.php.net/eol.php))." },
      { q: "Is Laravel 11 still supported?", a: "No. Laravel 11's security fixes ended on March 12, 2026. Laravel 12 receives security fixes until February 24, 2027, and Laravel 13, released in March 2026, is the version still getting bug fixes ([Laravel's support table](https://laravel.com/docs/13.x/releases))." },
      { q: "What PHP version does Laravel 13 need?", a: "Laravel 13 requires PHP 8.3 or newer. Upgrading from Laravel 8 therefore usually means upgrading PHP and often the server image as well." },
      { q: "What breaks when upgrading from Laravel 8 to 9?", a: "The most common changes are the move to Flysystem 3 for file storage and from SwiftMailer to Symfony Mailer, plus PHP 8.0 as the minimum version. Third-party packages that never added Laravel 9 support are usually the bigger problem." },
      { q: "Can I pay for extended security support for Laravel 8?", a: "Some vendors sell extended support for end-of-life PHP and Laravel versions. It can buy time for a planned upgrade, but it's a bridge rather than a long-term plan, since the wider package ecosystem keeps moving on." },
      { q: "How do I check which Laravel version my app runs?", a: "Run php artisan --version on the server, or look for laravel/framework in composer.lock. Check php -v as well, since the PHP version limits which Laravel versions you can run." },
    ],
  },

  "rocket-anything-shutdown-export-app": {
    title: "Rocket or Anything Shutting Down? How to Export Your App and Keep It Running",
    seoTitle: "Rocket or Anything Shutting Down? Export and Rehost Your App",
    description:
      "Rocket closes Dec 31 and Anything's hosting ends Jan 4. How to export your app, where to host it, and what usually breaks after the move.",
    keywords: ["Rocket.new shutting down", "Rocket.new export", "Anything app builder shutting down", "export Anything app", "migrate AI-built app", "rehost vibe coded app", "leave Lovable credit costs", "migrate off Base44"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-25",
    readMinutes: 6,
    icon: "deployed_code",
    related: [
      ["/services/vibe-coded-app-security-review", "Vibe-coded app security review"],
      ["/services/ai-app-rescue", "AI-built app rescue"],
      ["/blog/lovable-app-breaks-with-real-users", "What to fix first in an AI-built app"],
      ["/production-readiness-score", "Free production-readiness score"],
    ],
    answer:
      "Export now, while you still can. Rocket closes on December 31, and its export (ZIP or GitHub) sits on paid plans. Anything's hosting ends on January 4, 2027, and exports work until March 4. Download your code and your data separately, host the code yourself, then check secrets, logins, payments and your domain before switching traffic.",
    body: `Two AI app builders are closing within a few weeks of each other, and if your product lives on one of them, the clock matters more than anything else right now. Here are the dates, what an export actually gives you, and the things that quietly break when an app moves.

## When exactly do Rocket and Anything shut down?
| | Rocket | Anything |
| Building / editing | Stopped after Dec 5 | Editor switched off Dec 11 |
| Apps go offline | Dec 31, 2026 | Jan 4, 2027 |
| Last day to export | Before Dec 31 | Mar 4, 2027 |
| How to export | Code view: download ZIP or push to GitHub (paid plans) | One ZIP per project: code, database, assets, secrets |

Check the email each company sent you. If anything there differs from this table, the email wins. The dates were also reported by [YourStory (Rocket)](https://yourstory.com/2026/11/ai-app-builder-rocketnew-to-shut-down-december-31) and [9to5Mac (Anything)](https://9to5mac.com/2026/12/07/vibe-coding-platform-anything-is-shutting-down-hosted-apps-to-go-offline-soon/).

## What does the export give you, and what does it leave out?
The code, yes. But an app is more than its code.
- **Your data may be separate.** For Rocket, the code download doesn't include things your app collected, like form submissions, sign-ups or leads. Export those on their own. Anything's ZIP does include the database, which is the good news.
- **Hosting doesn't come with it.** Your app's address on the builder's domain stops working, and so does any custom domain still pointed at it.
- **Secrets need a new home.** API keys and passwords that lived in the builder's settings have to be set again wherever you host next. Treat this as a good moment to rotate them.

## Where should I host the exported app?
Pick the boring option that matches how the app was built:
- **A React or Next.js frontend:** Vercel or Netlify. Both connect to GitHub and deploy on every push.
- **A database:** if the app already used Supabase, keep that project and only move the frontend. If the data came out in the ZIP, a managed Postgres (Supabase or Neon) is the simplest place to load it.
- **Anything projects:** Anything itself recommends Replit and gives you a setup prompt for it. That's the fastest route if you just want the app back up. You can move it somewhere more permanent later.

Don't redesign anything during the move. Get the same app running somewhere you control first, then improve it.

## What usually breaks after the move?
This is where most of the pain is, and none of it shows up until a real user tries something:
1. **Login.** Sign-in redirect URLs and OAuth callbacks still point at the old address, so users get bounced or see an error. Update them in your auth provider.
2. **Payments.** Stripe (or similar) webhooks still send events to the old URL, so payments go through but your app never hears about them. Update the webhook URL and its secret ([Stripe's webhook guide](https://docs.stripe.com/webhooks)).
3. **Database rules.** If the database moved, check its access rules before going live ([Supabase's guide to Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)). A fresh database with the default open rules is how one user ends up seeing another user's data.
4. **Emails.** Password resets and receipts often send from the old platform's mail setup. Connect your own sending domain.
5. **Your domain.** Point DNS at the new host, then wait for it to propagate before you announce anything.

## Leaving Lovable or Base44 over credit costs?
Same checklist, different reason. Credit-based builders charge for AI actions, so the bill grows as you change the app, and some founders are moving off them for that alone. Before you plan the move, check that your plan lets you export the code and the data, connect the code to your own GitHub ([Lovable supports this](https://docs.lovable.dev/integrations/github)), then work through the same list above: data, secrets, logins, payment webhooks, emails and your domain. Moving off a builder doesn't mean rebuilding. It means owning what you already have.

## Is this a sign I should stop using AI app builders?
No. They're still a fast way to get a first version in front of people. The lesson is ownership: keep your code in your own GitHub, keep your data somewhere you can export any day, and know what your app depends on. If a vendor closing next month would take your product down, that's the risk to fix, whoever the vendor is.

## What should I do this week?
1. Export today. Code and data, both.
2. Put the code in your own GitHub account.
3. Get it running on a new host before the shutdown date, and test login, payments and email with a real account.
4. Run the free [Production-Readiness Score](/production-readiness-score) on the new setup. A move is a good time to catch the gaps a demo skipped.
5. If you'd rather not do the move yourself: a **migration check is $450, fixed**. I go through your export and list everything that will break before it goes live, with a 30-minute call. If you want it moved and live, that starts **from $1,500, fixed**, for a small app. See [AI-built app rescue](/services/ai-app-rescue) or book a call below.`,
    faq: [
      { q: "When does Rocket.new shut down?", a: "Rocket stopped new building after December 5 and closes on December 31, 2026. Apps hosted on Rocket, including custom domains pointed at it, go offline after that. Export your code and data before then ([YourStory](https://yourstory.com/2026/11/ai-app-builder-rocketnew-to-shut-down-december-31))." },
      { q: "When does Anything's hosting end?", a: "Anything switched off its editor on December 11, 2026 and ends hosting on January 4, 2027. You can still export a project, with its code, database, assets and secrets. On March 4, 2027, anything you haven't exported is deleted ([9to5Mac](https://9to5mac.com/2026/12/07/vibe-coding-platform-anything-is-shutting-down-hosted-apps-to-go-offline-soon/))." },
      { q: "Can I export my Rocket app on the free plan?", a: "Rocket's docs put ZIP download and GitHub export on paid plans. If you're on the free plan, contact Rocket support now rather than waiting." },
      { q: "What breaks when I move an AI-built app to a new host?", a: "Most often login redirect URLs, payment webhooks, database access rules, transactional email and DNS. Test each one with a real account before switching your domain." },
      { q: "Do I need to rebuild my app after leaving Rocket or Anything?", a: "Usually not. Get the exported app running on a host you control first, then fix and improve it in small steps." },
      { q: "Can I transfer my custom domain away from Rocket or Anything?", a: "Yes. If you bought the domain through the builder, transfer it to a registrar you control; if it was already yours, point its DNS at the new host. Anything's notice mentions transferring domains to another registrar." },
      { q: "Where should I host an exported Lovable, Rocket or Anything app?", a: "Choose a host that matches the stack: Vercel or Netlify for React or Next.js frontends, and a managed Postgres such as Supabase or Neon for the database. Anything recommends Replit for its projects. Get the same app running first, then improve it." },
      { q: "Does an Anything export include my database?", a: "According to Anything's notice, each project's export is a single ZIP with code, databases, assets and secrets. Exports remain available until March 4, 2027, even after hosting ends on January 4." },
      { q: "Do I need to rotate API keys after moving my app?", a: "It's strongly recommended. Keys that lived in the builder's settings or project files should be treated as exposed to that platform. Create new ones, update them on the new host and revoke the old ones." },
      { q: "How long does it take to move an app off an AI builder?", a: "For a small app with a clean export, a few days to get it running and tested on a new host. Login redirects, payment webhooks, database rules and email are the parts that usually take the time." },
    ],
  },

  "laravel-upgrade-cost": {
    title: "Laravel 8 Upgrade Cost: What It Really Takes (and Why Not to Stop at 11)",
    seoTitle: "Laravel 8 to 11/13 Upgrade Cost: What It Really Takes",
    description:
      "What upgrading an old Laravel 8 app really costs, what drives the price, how long it takes, and why you should aim for Laravel 13 instead of 11.",
    keywords: ["Laravel upgrade cost", "Laravel 8 to 11 upgrade cost", "Laravel 8 to 13 upgrade", "how long does a Laravel upgrade take", "Laravel 8 end of life", "is Laravel 8 still supported", "Laravel upgrade service"],
    datePublished: "2026-12-07",
    dateModified: "2026-12-25",
    readMinutes: 7,
    icon: "payments",
    related: [
      ["/services/ai-legacy-integration", "Add AI to an older Laravel app"],
      ["/services/laravel-upgrade", "Laravel upgrade service"],
      ["/services/legacy-modernization", "Legacy PHP modernization & code audits"],
      ["/blog/upgrade-legacy-php-without-downtime", "Upgrading legacy PHP/Laravel without downtime"],
      ["/production-readiness-score", "Free production-readiness score"],
    ],
    answer:
      "For most Laravel 8 apps, the upgrade takes one senior developer somewhere between one week and three months, so roughly $3,000 to $30,000+ at senior contractor rates. The price depends far less on the Laravel version than on your packages, your tests and how far behind PHP is. And don't budget for Laravel 11: it stopped getting security fixes in March 2026. Aim for Laravel 13.",
    body: `If you're still on Laravel 8, you're running a framework that stopped getting security fixes in January 2023. Most prices you'll find online are a wide range with no reasoning behind them. Here's how I actually estimate it, after doing this kind of work across a lot of PHP codebases, including a staged upgrade of a platform serving about a million users.

## Why not just upgrade Laravel 8 to 11?
Because Laravel 11 is already end of life. Its security fixes ended on March 12, 2026. Laravel 12 only gets security fixes until February 24, 2027 ([Laravel's support table](https://laravel.com/docs/13.x/releases)). Laravel 13 (released March 2026) is the version still getting bug fixes, with security fixes into 2028.

If you pay for an "8 to 11" upgrade today, you land on another unsupported version and pay again next year. The extra step from 11 to 13 is usually small compared to the 8 to 11 part, so do it in the same project.

## What does a Laravel 8 upgrade actually involve?
You don't jump straight from 8 to 13. You go one major version at a time, and PHP has to move with you:

| Laravel version | Minimum PHP | What usually bites |
| 9 | 8.0 | File storage library change (Flysystem 3), SwiftMailer replaced by Symfony Mailer |
| 10 | 8.1 | Removed deprecated methods, stricter types, package updates |
| 11 | 8.2 | New slimmer app structure (optional for old apps), more package updates |
| 12 | 8.2 | Mostly small changes |
| 13 | 8.3 | PHP 8.3 on every server, final package catch-up |

The official guides list every breaking change, for example [8 to 9](https://laravel.com/docs/9.x/upgrade) and [12 to 13](https://laravel.com/docs/13.x/upgrade). Each step is: update dependencies, fix what breaks, run the tests, deploy, watch it for a few days. Tools like [Laravel Shift](https://laravelshift.com/shifts) automate a good part of the code changes and are worth the money. They don't fix your packages, your server or your missing tests, though, and that's where the cost lives.

## What drives the cost up?
In rough order of how much they matter:
1. **No automated tests.** This is the big one. Without tests, every step needs manual checking of every important flow. Writing tests for the money paths (signup, login, checkout, billing) first often makes the whole upgrade cheaper.
2. **Abandoned packages.** Old packages that never got updates for newer Laravel or PHP have to be replaced or rewritten. Five abandoned packages can cost more than the framework upgrade itself.
3. **PHP and server age.** If the servers run PHP 7.4 on an old OS, the hosting has to be upgraded too. That's a separate piece of work with its own risk.
4. **Custom hacks in the framework.** Overridden core classes, edited vendor files and clever workarounds all break on upgrade and need someone to understand them first.
5. **Size and age of the codebase.** More models, more jobs, more integrations, more things to check.
6. **Release process.** No Git workflow, no staging, manual FTP deploys? Then set that up first. It pays for itself in the first week.

## So how much does it cost?
These are my rough estimates for one senior developer doing the work properly, not a quote:

| App | Typical shape | Effort | Rough cost |
| Small | A few dozen models, few packages, some tests | 1–2 weeks | $3k–8k |
| Medium | Real business app, 20+ packages, thin tests | 3–6 weeks | $10k–25k |
| Large or messy | Years of changes, abandoned packages, no tests, old servers | 2–3+ months | $30k+ |

The cost column is the effort multiplied by $75 to $105 an hour, at 40 hours a week. That's a planning assumption, not a quote. It sits between marketplace rates, where [Lemon.io](https://lemon.io/rate-calculator/laravel-developers/) lists most senior Laravel developers at $38 to $56 an hour, and US freelance rates, which [Second Talent](https://www.secondtalent.com/cost-to-hire/laravel-developer/) puts at $110 to $171. Use your own developer's rate and the same weeks to get your number.

Agencies will often quote higher because they add project management and margin. Cheap quotes usually skip the testing and server work, and that's where upgrades go wrong in production. A short audit before any quote is the only way to get a number you can trust. My guide to [software quote red flags](/blog/is-my-software-quote-fair) shows what to look for.

## How long does a Laravel upgrade take?
Same table as above: one week for a small, well-tested app, a few months for a large one with no tests. Doing it in stages means you can ship each version on its own, so you see progress every week and nothing ships as one big risky release.

## Can I keep running Laravel 8 for now?
You can, but you're carrying risk you can't patch. (More on that in [is Laravel 8 still supported?](/blog/is-laravel-8-still-supported)) New security issues in Laravel 8 won't get fixed upstream, and newer packages stop supporting it, so every new feature gets harder. Paid extended-support services exist, and they can buy time, but they're a bridge, not a fix. If the app handles payments or personal data, I'd treat the upgrade as overdue.

## Is it worth upgrading, or should we rewrite?
Upgrade, almost always. A rewrite rebuilds features you already have while the old app still needs care. When I modernized a legacy e-commerce and CRM platform in stages (framework, then PHP, then MySQL), the business kept selling the whole time, load times dropped by about 60% and server costs fell by about $6,000 a month. Rewrites make sense only when the core design can't support where the business is going. More on the approach in [upgrading legacy PHP/Laravel without downtime](/blog/upgrade-legacy-php-without-downtime).

## What should I do first?
1. Check your current Laravel and PHP versions (run php artisan --version and php -v).
2. List your packages and mark the ones with no release in the last two years.
3. Run the free [Production-Readiness Score](/production-readiness-score) to see how safe your release process is before you start.
4. Get an audit and a staged plan. That's how my [Laravel upgrade service](/services/laravel-upgrade) starts: you get the risks, the order of work and a fixed number before anything changes.`,
    faq: [
      { q: "How much does it cost to upgrade Laravel 8 to Laravel 11 or 13?", a: "For one senior developer, roughly 1–2 weeks ($3k–8k) for a small, tested app, 3–6 weeks ($10k–25k) for a typical business app, and 2–3+ months ($30k+) for a large app with no tests and abandoned packages. Tests, packages and server age drive the price more than the version number." },
      { q: "Is Laravel 8 still supported?", a: "No. Laravel 8 stopped receiving security fixes in January 2023. Laravel 11 also reached end of life in March 2026, so upgrade to Laravel 13." },
      { q: "Can I upgrade straight from Laravel 8 to 13?", a: "Not in one jump. Go one major version at a time (9, 10, 11, 12, 13), upgrading PHP along the way to at least 8.3. Each step can be tested and deployed on its own." },
      { q: "How long does a Laravel upgrade take?", a: "From about one week for a small app with good tests to two or three months for a large app with no tests, old servers and abandoned packages." },
      { q: "Is Laravel still worth using in 2026?", a: "Yes. Laravel is actively developed, releases a major version every year and runs large, fast products. The risk is running an old version of it, not the framework itself." },
      { q: "What does a Laravel upgrade cost in the UK?", a: "[Rocking Tech](https://rockingtech.co.uk/blog/laravel-version-upgrades-why-falling-behind-costs-more-every-year) (April 2026) estimates a single-version upgrade of a small to medium app at \u00a31,750 to \u00a34,500 at contractor rates or \u00a33,000 to \u00a312,000 at agency rates, and a multi-version catch-up at \u00a37,000 to \u00a318,000 (contractor) or \u00a312,000 to \u00a340,000 (agency)." },
      { q: "Is it cheaper to upgrade Laravel one version at a time?", a: "Usually, yes, in total risk if not always in hours. Each step is smaller, testable and releasable on its own, so problems are found early and traced to one change. Jumping several versions at once tends to fail in ways that are hard to debug." },
      { q: "Does Laravel Shift reduce the cost?", a: "It can. Laravel Shift automates much of the framework-level code change for each version jump ([Shift's price list](https://laravelshift.com/shifts) shows $19 for Laravel 12 to 13, $29 for 11 to 12 and $39 for each older jump). It doesn't replace abandoned packages, write missing tests or upgrade your servers, which is where most of the effort sits." },
      { q: "What are the biggest cost drivers in a Laravel upgrade?", a: "Missing automated tests, abandoned third-party packages, how far behind PHP and the server OS are, and custom changes to framework internals. The Laravel version gap itself matters less than these." },
      { q: "Should I upgrade Laravel or rewrite the app?", a: "Upgrade in most cases. A rewrite rebuilds features you already have while the old system still needs maintaining. A rewrite is worth considering only when the core design can't support where the business is going." },
    ],
  },

  "lovable-app-breaks-with-real-users": {
    title: "My Lovable App Breaks With Real Users: What to Fix First",
    seoTitle: "Lovable, Bolt or Cursor App Breaking? What to Fix First",
    description:
      "Your app built with Lovable, Bolt or Cursor works in the demo but breaks with real users. The fixes that matter most, in the order to do them.",
    keywords: ["Lovable app breaking", "fix Lovable app", "vibe coding app problems", "make AI-built app production ready", "Bolt app slow", "Cursor app security"],
    datePublished: "2026-11-28",
    dateModified: "2026-12-25",
    readMinutes: 6,
    icon: "bolt",
    related: [
      ["/services/vibe-coded-app-security-review", "Vibe-coded app security review"],
      ["/services/pre-pilot-technical-review", "Pre-pilot technical review"],
      ["/services/ai-app-rescue", "AI-built app rescue"],
      ["/production-readiness-score", "Free production-readiness score"],
    ],
    answer:
      "Fix things in this order: security and data first (exposed keys, missing authorization, open database rules), then backups and error monitoring, then performance with real data, then the release process. Most AI-built apps don't need a rewrite. They need the foundations a demo skips. Run the free Production-Readiness Score to see where your app stands in three minutes.",
    body: `AI tools like Lovable, Bolt, Cursor and Replit are genuinely good at one thing: getting a working first version in front of people fast. The trouble starts when real users, real data and real money arrive. The demo was never built for that.

## Why does my AI-built app break with real users?
Because a demo and a product solve different problems. A demo proves the idea works. A product has to stay secure, fast and correct when hundreds of people use it at once, with messy real data, on a bad network, while you keep shipping changes. AI tools optimize for the first goal. The second one needs deliberate engineering.

## Step 1: fix security and data exposure first
This is first because these mistakes are the hardest to undo. Check for:
- **API keys and secrets in the frontend or in Git.** Anything shipped to the browser is public. Move secrets to server-side environment variables and rotate any key that was ever exposed.
- **Missing authorization.** Being logged in is not the same as being allowed. Every request should check that this user may access this specific record. It's the first gap I look for in AI-built apps. Broken access control was ranked first in the [OWASP Top 10 (2021)](https://owasp.org/Top10/A01_2021-Broken_Access_Control/).
- **Open database rules.** If your database is reachable from the browser, its access rules decide who can read and change data. Defaults are often far too open. On Supabase, that means [Row Level Security on every exposed table](https://supabase.com/docs/guides/database/postgres/row-level-security).

## Step 2: make sure you can recover
- Turn on **automatic backups** and test a restore once ([what Supabase backs up on each plan](https://supabase.com/docs/guides/platform/backups)).
- Add **error monitoring** and uptime alerts, so you hear about problems before users tell you.

## Step 3: fix performance with real data
Apps that were instant with ten test records slow down with ten thousand real ones. The usual causes:
- Missing database indexes and repeated queries.
- Loading far more data than the page needs.
- Slow work (emails, AI calls, imports) running inside the request instead of in a background queue.

## Step 4: make releases safe
When every fix breaks something else, the problem is usually the process, not the code. Put the code in Git, add a few tests for the flows that make money (signup, login, payments), deploy through a pipeline and make rollback a one-step action.

## Do I need to rebuild from scratch?
Usually not. A rebuild throws away working features and months of learning. In my experience across 100+ client projects, most "we need a rewrite" situations are really "we need foundations, performance work and a release process." Rebuild only the parts that truly can't support where the product is going.

| Option | Fits when | Watch out for |
| **Fix the foundations in place** | The app works and users want it; the gaps are security, data, speed and releases | Do security and data first, before anything visible |
| **Rebuild one part** | One area (often auth or the data model) can't support where the product is going | Rebuild that part only and keep the rest running |
| **Full rewrite** | The core design can't support the business and you can pause new features | You rebuild features you already have and run two systems for months |
| **Leave it as is** | Still a demo, with no real users, payments or personal data | The risk arrives with the first real users |

## What should I do right now?
1. Run the free [Production-Readiness Score](/production-readiness-score). It takes three minutes and lists your gaps in priority order.
2. Fix every security and data item before you spend money on marketing.
3. If you'd rather have an expert look at it, see [AI-built app rescue](/services/ai-app-rescue).

If your app is on Rocket or Anything, both are shutting down. Read [how to export your app and keep it running](/blog/rocket-anything-shutdown-export-app) first.`,
    faq: [
      { q: "Is it safe to launch an app built with Lovable or Bolt?", a: "It can be, once the basics are in place: secrets kept on the server, authorization on every request, sensible database rules, backups and error monitoring. Many AI-built apps skip some of these, so check before you put real users and payments on it." },
      { q: "Why does my vibe-coded app get slower as users sign up?", a: "Usually missing database indexes, repeated queries, pages loading too much data, or slow work like emails and AI calls running inside the request. These are fixable without a rewrite." },
      { q: "Can I keep using AI tools after fixing the foundations?", a: "Yes. With clear structure, tests and a safe release process, AI tools and developers can keep building quickly without breaking production." },
      { q: "What is Supabase Row Level Security and why does it matter?", a: "Row Level Security (RLS) is a Postgres feature that Supabase uses to decide which rows each user can read or change. Apps that call Supabase from the browser rely on it: with RLS off or with policies that allow everyone, any user holding the public key can read or change other users' data." },
      { q: "Is the Supabase anon key safe to expose in the frontend?", a: "Yes, it's designed to be public, but only if Row Level Security is enabled and correctly configured on every exposed table. The service role key is different: it bypasses RLS and must never be shipped to the browser." },
      { q: "Have Lovable apps had real security problems?", a: "Yes. CVE-2025-48757, reported in 2025, describes insufficient Row Level Security in Lovable-generated apps that exposed data. It's a reminder to check database rules on any AI-built app before real users arrive." },
      { q: "How do I test whether one user can see another user's data?", a: "Create two test accounts, create records with the first, then try to read and change them with the second, through the UI and directly against the API. If anything succeeds, authorization or database rules need fixing." },
      { q: "Can AI-built apps handle real traffic?", a: "They can, once the usual gaps are fixed: database indexes, pagination, connection pooling, caching and moving slow work into background jobs. Problems usually come from patterns that work with test data, not from the tool itself." },
      { q: "Should I rewrite my Lovable app in a traditional framework?", a: "Rarely as a first step. Fix security, data and performance first, keep the code in your own Git repository, and decide later whether specific parts need rebuilding once you know where the product is going." },
      { q: "What should I check before taking payments in an AI-built app?", a: "That secret keys live only on the server, payment webhooks are verified and processed once, prices and amounts are calculated server-side rather than trusted from the browser, and errors are monitored. The free Production-Readiness Score covers these checks." },
    ],
  },

  "build-saas-mvp-non-technical-founder": {
    title: "How to Build a SaaS MVP as a Non-Technical Founder",
    seoTitle: "How to Build a SaaS MVP as a Non-Technical Founder",
    description:
      "A practical path for non-technical founders: scope the smallest useful SaaS MVP, pick a stack that won't need a rewrite, and choose who builds it.",
    keywords: ["build SaaS MVP", "SaaS MVP development", "MVP for non-technical founders", "how to build an MVP without a technical co-founder", "SaaS MVP cost"],
    datePublished: "2026-11-28",
    dateModified: "2026-12-25",
    readMinutes: 7,
    icon: "rocket_launch",
    related: [
      ["/services/pre-pilot-technical-review", "Pre-pilot technical review"],
      ["/services/technical-founder-partner", "Technical partner for your MVP"],
      ["/blog/technical-cofounder-vs-fractional-cto", "Technical co-founder vs fractional CTO"],
      ["/blog/fractional-cto-cost", "What a fractional CTO costs in 2026"],
    ],
    answer:
      "Start with the problem, not the features: define the one job your first users need done, then cut everything else. Choose a mainstream, well-supported stack, keep the architecture simple, and put a technical person on your side who owns scope, quality and hiring, whether that's a co-founder, a technical partner or a fractional CTO. Validate with real users before you build the second version.",
    body: `Most SaaS MVPs fail for business reasons, not technical ones. But a lot of runway gets burned on technical decisions a non-technical founder had no way to judge. Here's the path I'd follow.

## How do I build an MVP without a technical co-founder?
You don't need a co-founder to build an MVP. You need one experienced technical person who owns the decisions: a technical partner or fractional CTO who scopes the smallest useful version, picks a boring stack, builds it or hires and reviews the people who do, and hands you code and accounts you own. Equity can wait until the idea is proven.

## Step 1: define the one job, not the feature list
Write down who your first user is and the one painful job your product does for them. Every feature that doesn't serve that job waits for version two. A small MVP is faster to build, cheaper to change and easier to learn from. Y Combinator's [How to Plan an MVP](https://www.ycombinator.com/library/6f-how-to-plan-an-mvp) is a good short talk on this.

## Step 2: decide how you'll validate it
Before writing code, decide what proves the idea works: paying customers, a usage target, a waitlist converting. If you can't measure it, you can't learn from the MVP.

## Step 3: choose a boring, proven stack
For most SaaS products, a mainstream web framework, a relational database and a standard cloud host are the right choice. Popular tools are easier to hire for, better documented and less likely to need a rewrite. Novel technology is a cost you pay later.

## Step 4: get someone technical on your side
You need one person who owns technical decisions and can tell good work from confident work. Your options:

| Option | Best when | Watch out for |
| **Technical co-founder** | The business is proven enough to share long-term | Takes months to find; equity is permanent |
| **Technical partner or [fractional CTO](/blog/fractional-cto-cost)** | You need to build and validate fast | Agree scope and ownership clearly |
| **Agency** | Scope is fixed and well defined | Incentive to build more, not less |
| **Freelancers alone** | Small, clear tasks | Nobody owns the whole product |

Already have prices from an agency or freelancer? Here's [how to check if a software quote is fair](/blog/is-my-software-quote-fair) before you sign.

## Step 5: build it to be changed
Simple architecture, code in Git, reviews before release, automated deployment and basic monitoring. None of this slows an MVP down; it's what lets you change direction quickly after users react.

## Step 6: launch small and listen
Put it in front of real users early, measure the one thing that proves value, and plan version two from evidence instead of guesses.

## Can I build an MVP with AI tools instead?
For a prototype, yes. Tools like Lovable and Bolt are a fast way to test an idea. Before real users, payments or investors, have it reviewed. The most common gaps are security, data protection and performance. The free [Production-Readiness Score](/production-readiness-score) is a good first check.

I help non-technical founders through exactly this as a [technical partner](/services/technical-founder-partner): scoping, stack choice, building and hiring.`,
    faq: [
      { q: "How do I build an MVP without a technical co-founder?", a: "You don't need a co-founder to build an MVP. You need one experienced technical person who owns the decisions: a technical partner or fractional CTO who scopes the smallest useful version, picks a boring stack, builds it or hires and reviews the people who do, and hands you code and accounts you own. Equity can wait until the idea is proven." },
      { q: "Can a non-technical founder build a SaaS MVP?", a: "Yes. You need a clear problem, a small scope and one technical person who owns decisions and quality, whether that's a co-founder, a technical partner or a fractional CTO." },
      { q: "How small should a SaaS MVP be?", a: "As small as possible while still doing the one job your first users need. If a feature doesn't help prove that job, it waits for version two." },
      { q: "What tech stack should my MVP use?", a: "A mainstream, well-supported web framework, a relational database and a standard cloud host. Popular stacks are easier to hire for and less likely to need a rewrite." },
      { q: "How much does it cost to build a SaaS MVP?", a: "Published 2026 figures vary widely with scope: [Purrweb](https://www.purrweb.com/blog/saas-development-cost/) puts a SaaS MVP at about $30,000 to $80,000 over two to four months, and [Magora](https://magora-systems.com/mvp-development-company-uk/) puts a UK startup MVP at about \u00a310,000 to \u00a325,000. The biggest cost driver is scope, so cutting features to the one job your first users need is the most effective way to lower it." },
      { q: "How long does it take to build an MVP?", a: "For a focused SaaS MVP, typically two to four months from agreed scope to first real users. Discovery and scoping often take a few weeks before that. If the estimate is much longer, the scope is usually too big for a first version." },
      { q: "Should I hire an agency or freelancers to build my MVP?", a: "Either can work if someone senior owns the technical decisions on your side. Agencies suit a fixed, well-defined scope; freelancers suit small, clear tasks. The common failure is having nobody who owns the whole product, its architecture and its quality." },
      { q: "Can I use no-code or AI builders like Lovable or Bubble for my MVP?", a: "Yes, for validating an idea quickly. Before real users, payments or investors, have the security, data model and performance reviewed, and make sure you can export the code and data if you outgrow the platform." },
      { q: "What should a non-technical founder own from day one?", a: "The code repository, hosting, domain, database and third-party accounts should all be in your company's name, with at least two people holding admin access. That protects you if a freelancer or agency relationship ends." },
      { q: "How do I know if my developers are building the right thing?", a: "Agree the one outcome the MVP must prove, review working software every week or two rather than status reports, and have an independent senior engineer look at the code and architecture before you scale spending." },
    ],
  },

  "technical-cofounder-vs-fractional-cto": {
    title: "Technical Co-founder vs Fractional CTO: Which Do You Need?",
    seoTitle: "Technical Co-founder vs Fractional CTO: Which Do You Need?",
    description:
      "Technical co-founder or fractional CTO? How they differ in cost, commitment, equity and speed for a non-technical founder, and when each is right.",
    keywords: ["technical co-founder vs fractional CTO", "find a technical co-founder", "do I need a technical co-founder", "technical co-founder alternative", "fractional CTO for startups"],
    datePublished: "2026-11-28",
    dateModified: "2026-12-25",
    readMinutes: 5,
    icon: "groups",
    related: [
      ["/services/technical-due-diligence", "Technical due diligence for seed and Series A"],
      ["/services/technical-founder-partner", "Technical co-founder alternative"],
      ["/services/fractional-cto", "Fractional CTO services"],
      ["/blog/fractional-cto-cost", "What a fractional CTO costs in 2026"],
    ],
    answer:
      "A technical co-founder is a long-term partner who shares ownership and risk. A fractional CTO is senior technical leadership you hire part-time, without giving up equity. If the business is still unproven, a fractional CTO or technical partner gets your product built and validated faster. Bring on a co-founder once you know the business works and need someone fully committed for years.",
    body: `"Find a technical co-founder" is the default advice for non-technical founders. It's not wrong, but it's often premature. Here's how the two options really compare.

## What's the difference?
A **technical co-founder** joins the company as an owner. They share the risk, usually work for equity and below-market pay, and commit for years. A **fractional CTO** is an experienced technical leader who works with you part-time, for a fee, owning strategy, architecture, hiring and delivery for as long as you need.

## How do they compare?
| | Technical co-founder | Fractional CTO |
| **Cost** | Equity (often large) plus salary later | Monthly fee, no equity |
| **Time to start** | Often months of searching | Days |
| **Commitment** | Years, hard to undo | Flexible, ends when you're ready |
| **Experience** | Varies widely | Usually senior, has done it before |
| **Best stage** | Business proven, long road ahead | Idea to MVP, rescue, scale-up |

## When should you find a technical co-founder?
- The business is validated and technology is central to it for the long term.
- You've worked with the person before and trust them.
- You can afford to give meaningful equity to the right person.

If that's you, [Y Combinator's co-founder matching](https://www.ycombinator.com/cofounder-matching) is free and a sensible place to start looking.

## When is a fractional CTO the better choice?
- You need to build and validate an MVP now, not after a months-long search.
- You have an existing product that is slowing down, breaking or costing too much.
- You need someone to hire and lead developers you can't evaluate yourself.
- An investor wants a credible technical roadmap.

## Can you start with one and move to the other?
Yes, and it's often the smartest path. A fractional CTO or technical partner builds the first version, sets up a clean architecture and helps you hire. Once the business is proven, they can help you find and evaluate a long-term technical co-founder or full-time CTO.

If you're weighing this decision, see how I work as a [technical partner for non-technical founders](/services/technical-founder-partner), or read [what a fractional CTO costs](/blog/fractional-cto-cost).`,
    faq: [
      { q: "Do I need a technical co-founder to start a startup?", a: "No. Many startups build and validate their first product with a technical partner or fractional CTO, then bring on a co-founder or full-time CTO once the business is proven." },
      { q: "How much equity does a technical co-founder get?", a: "It varies widely with timing, contribution and risk. Because equity is permanent, many founders validate the business first with a paid technical partner before committing to a co-founder split." },
      { q: "Can a fractional CTO become a co-founder later?", a: "Sometimes, if both sides want it. More often, a fractional CTO helps you find and evaluate the right long-term technical leader." },
      { q: "How much does a fractional CTO cost compared with a co-founder?", a: "A co-founder usually costs equity rather than cash at the start. A fractional CTO costs cash: [A.Team's 2026 US benchmarks](https://www.a.team/talent/guides/fractional-cto-rates) put advisory engagements at about $4,000 to $10,000 a month and more active ones at about $10,000 to $25,000. My fractional CTO cost guide covers the ranges in detail." },
      { q: "How quickly can a fractional CTO start?", a: "Often within days or a couple of weeks, compared with the months it can take to find a co-founder you trust and agree terms with." },
      { q: "Can a fractional CTO build the product as well as lead it?", a: "Some do, especially at MVP stage. Others focus on decisions, architecture and leading developers. Agree up front how much hands-on building is included." },
      { q: "What should I look for in a fractional CTO?", a: "Evidence of shipping and running real products at your stage, clear communication with non-technical founders, honesty about what they won't do, and references or case studies you can check." },
      { q: "Can a fractional CTO help me find a technical co-founder later?", a: "Yes. A fractional CTO can define the role, assess candidates and hand over the architecture and team so a future co-founder or full-time CTO starts from a solid base." },
      { q: "Is a fractional CTO the same as an agency?", a: "No. An agency sells building capacity; a fractional CTO represents your side: setting direction, reviewing work, hiring and holding delivery to account, whether the building is done in-house, by freelancers or by an agency. If you already have agency prices, see [how to compare software quotes](/blog/is-my-software-quote-fair)." },
      { q: "What are the risks of a fractional CTO?", a: "Limited availability, possible conflicts with other clients and knowledge leaving with them. Reduce them with clear time commitments, written decisions and documentation, and access kept in your company's accounts." },
    ],
  },

  "fractional-cto-cost": {
    title: "Fractional CTO Cost in 2026: What Startups Actually Pay",
    seoTitle: "Fractional CTO Cost in 2026: What Startups Actually Pay",
    description:
      "What a fractional CTO costs in 2026: US monthly ranges, UK day rates, hourly vs retainer pricing, and how it compares with a full-time CTO.",
    keywords: ["fractional CTO cost", "fractional CTO pricing", "fractional CTO rates", "fractional CTO hourly rate", "fractional CTO cost UK", "fractional CTO monthly retainer", "how much does a fractional CTO charge", "fractional CTO vs full-time CTO"],
    datePublished: "2026-11-24",
    dateModified: "2026-12-24",
    readMinutes: 11,
    icon: "payments",
    related: [
      ["/services/technical-due-diligence", "Technical due diligence"],
      ["/services/fractional-cto", "Fractional CTO services"],
      ["/services/technical-founder-partner", "Technical founder partner"],
    ],
    answer:
      "In 2026, published US benchmarks put fractional CTOs at about $4,000 to $10,000 a month for advisory work and $10,000 to $25,000 for roughly a day a week. UK guides quote about £900 to £1,600 a day. A US full-time CTO can cost $325,000+ in year one. Exact cost depends on time, ownership and urgency.",
    body: `What matters more than the number is what you're actually buying. But you came for numbers, so here they are first, with where they come from.

## How much does a fractional CTO cost in 2026?
**Prices reviewed December 2026.** These are benchmarks published by the individual providers linked below, not independent market surveys and not quotes. They're also not my rates. Real fees vary with experience, location, scope and responsibility.

US benchmarks from [A.Team's 2026 fractional CTO rate guide](https://www.a.team/talent/guides/fractional-cto-rates):

| Engagement | Hours a month (A.Team) | Roughly, in days | US range per month |
| Advisory | 10–15 | A few hours a week | $4,000 to $10,000 |
| Active fractional CTO | 20–40 | About one day a week | $10,000 to $25,000 |
| Interim or near full-time | 40+ | More than a day a week, up to near full-time | $20,000 to $40,000 |
| Defined project (architecture review, due diligence) | Fixed scope | n/a | Quoted per project |

The "roughly, in days" column is my conversion, assuming 8-hour days and about 4 weeks a month (one day a week is about 32 hours a month).

Other providers publish different numbers. [Fractionus](https://fractionus.com/blog/fractional-cto-cost-us) puts typical US retainers at $9,000 to $22,000 a month (around $13,000 to $16,000 for two to three days a week) and hourly rates for senior fractional CTOs at $250 to $500. There's no single authoritative dataset, so treat every figure here as directional.

## What does that look like for my budget?
Time is the biggest lever. Roughly:
- **A few hours a week:** strategy, architecture reviews, a second opinion on what your developers propose. A.Team's advisory range.
- **About one day a week:** someone who owns technical decisions, runs priorities with the team and reports to you weekly. A.Team's active range.
- **Two days a week or more (64+ hours a month):** hands-on delivery ownership, hiring and a rescue or major build in progress. That's A.Team's interim band, though Fractionus prices two to three days a week lower. Ask for a quote at the commitment you actually need.

The actual number depends on the agreed rate, how much the CTO owns (advice vs. accountable for delivery), and how urgent the work is.

## How much does a fractional CTO cost in the US, UK and Europe?
- **US:** the ranges above. Most published benchmarks are US-based and quoted per month.
- **UK:** usually quoted as day rates. [EXEC Capital](https://www.execcapital.co.uk/fractional-cto-day-rates/), a UK recruiter, quotes £900 to £1,500 a day including its fee, and [Fractional Quest](https://fractional.quest/fractional-cto-cost) collects published UK bands of £1,000 to £1,600 a day. For contrast, [ITJobsWatch](https://www.itjobswatch.co.uk/contracts/uk/chief%20technology%20officer.do) shows a median of £881 a day for UK CTO contract job ads in the six months to December 2026. That's general CTO contract roles, not fractional work, and it's based on only a handful of quoted rates.
- **Europe:** fewer reliable published benchmarks. Rates are usually quoted per day in euros and vary a lot by country. Ask two or three people for a scoped quote rather than trusting one number.
- **Remote, international:** you can find strong people outside your own market at lower rates. Judge them on what they've actually shipped and run, not on price alone.

## How is fractional CTO pricing structured?
There are three common models:

| Model | How it works | Best for |
| Monthly retainer | Fixed fee for an agreed share of time (e.g. 1–2 days/week) | Ongoing leadership, the most common |
| Project-based | Fixed scope and price (e.g. architecture review, MVP plan) | One clear problem with an end date |
| Hourly / advisory | Pay per call or per hour | Occasional second opinions |

A retainer is usually the best value, because the CTO builds context about your product and team, and context is what makes the advice good. My own engagements are a fixed monthly retainer or a fixed project price, quoted after a free 30-minute call.

## What drives the price up or down?
- **Time commitment:** a few hours a week versus two to three days.
- **Ownership:** advice only, or accountable for delivery, hiring and the team.
- **Stage and complexity:** an MVP plan is simpler than scaling a platform with real users and real data.
- **Urgency:** rescuing a product that's breaking in production costs more than planning a new one.

## What should be in writing before you sign?
The monthly fee is only part of the cost. Ask for a clear answer to each of these before you compare two quotes:
- **Who pays the developers?** A fractional CTO's fee normally covers their own time. Engineers, designers and testers are usually a separate budget.
- **What happens if the hours run over?** Agree whether extra time is billed, carried over or stopped until you approve it.
- **Who owns the code and accounts?** Your company should own the code, the cloud account, the domain and the documentation from the first day.
- **What costs extra?** Travel, cloud hosting, AI usage and paid tools can be added on top.
- **How do you leave?** Look for a short notice period and a written handover, so you're never locked in by what one person knows.

## Fractional CTO vs full-time CTO: which is cheaper?

| | Fractional CTO | Full-time CTO |
| Cost | Monthly retainer or project fee | Salary, equity, benefits; for a US hire, A.Team estimates year-one cash at about $325,000 to $490,000 |
| Commitment | Agreed days a week, flexible | Full time, long notice |
| Time to start | Days to a couple of weeks | Usually months of searching |
| Equity | Not usually required | Usually expected |
| Best for | Pre-seed to growth stage, or a gap between leaders | Technology is the business at scale and needs a leader every day |

Over 12 months, A.Team's range for about a day a week ($10,000 to $25,000 a month) adds up to $120,000 to $300,000. Their estimate for a full-time US hire is about $325,000 to $490,000 in the first year, before equity. At the top of the range the gap gets small, so if you need several days a week for a full year, compare both options properly.

These are typical patterns, not rules. Some fractional engagements include equity or a minimum term.

## When do you need one?
- You're a non-technical founder about to spend real money on development.
- Your product works in the demo but breaks with real users. That includes AI-built apps (Lovable, Bolt, Cursor).
- Your developers are busy, but you can't tell if they're building the right thing.
- An investor is about to look at your tech.
- Your server bill keeps growing while the product doesn't get faster.

## When is a fractional CTO the wrong choice?
- You need someone to write code all week. Hire a senior developer.
- You have one specific question. A fixed-price review costs less than a monthly retainer.
- You already have a large engineering team that needs a leader every day. Hire full time.
- You want someone to agree with a decision you've already made.

Be careful with a quote that has no written scope, a long minimum term, or an hourly rate with no limit on the hours.

## What does a fractional CTO actually do?
- **Technology strategy:** what to build, in what order, on what stack, and what *not* to build yet.
- **Architecture decisions** that won't need a rewrite in 12 months.
- **Hiring:** writing the role, interviewing, and judging candidates you can't evaluate yourself.
- **Delivery ownership:** turning business goals into a plan, then making sure the team ships it.
- **Investor and board conversations:** technical due diligence, roadmap credibility, risk.

## What results should you expect?
Real outcomes, not slide decks. In two separate roles I led cross-functional teams of about 10–12 people, responsible for technical direction, architecture and delivery. In one of them, an Australian retailer's e-commerce and CRM platform serving about 1M users was slow, crashed during traffic spikes and was getting expensive to run. We put a proper release process in place first, upgraded the framework, PHP and MySQL in stages, fixed the slowest queries and moved heavy work into background jobs. The result was **about 60% faster load times and about $6,000/month lower server costs**, with no downtime during traffic spikes. [Read the case study](/case-studies/platform-modernization). Right now I lead development of a US multi-vendor SaaS platform, including its AI workflow system: [multi-vendor SaaS case study](/case-studies/saas-scaling).

If you want someone to own architecture, technical decisions and delivery for your product, see my [fractional CTO services](/services/fractional-cto).`,
    faq: [
      { q: "How much does a fractional CTO cost per month?", a: "[A.Team's 2026 US benchmarks](https://www.a.team/talent/guides/fractional-cto-rates) put advisory engagements (10–15 hours a month) at roughly $4,000 to $10,000 a month, and active fractional CTOs (20–40 hours, about a day a week) at roughly $10,000 to $25,000. Other providers publish different ranges, and interim engagements run higher." },
      { q: "What is a fractional CTO's hourly rate?", a: "Senior fractional CTOs who quote hourly are typically in the $250 to $500 an hour range in the US. Most engagements are priced as a monthly retainer instead, which usually works out cheaper per hour." },
      { q: "How much does a fractional CTO cost in the UK?", a: "UK fractional CTOs usually quote day rates. Published UK guides put them at about £900 to £1,600 a day. For comparison, UK CTO contract job ads had a median of £881 a day in the six months to December 2026, based on only a few quoted rates." },
      { q: "Is a fractional CTO cheaper than a full-time CTO?", a: "Usually, for early and growth-stage companies. For a US hire, [A.Team](https://www.a.team/talent/guides/fractional-cto-rates) estimates a full-time CTO's first-year cash cost at about $325,000 to $490,000 before equity, while a fractional CTO at about a day a week costs a fraction of that." },
      { q: "Can a startup hire a fractional CTO on a limited budget?", a: "Yes. Start with a fixed-price review or a few hours a month of advisory support, then increase the time only when the product or team needs more ownership." },
      { q: "Do fractional CTOs charge hourly or monthly?", a: "Mostly monthly retainers for ongoing work, fixed prices for defined projects such as an architecture review, and hourly only for occasional advisory calls." },
      { q: "What is included in a fractional CTO retainer?", a: "Agreed time each week or month, ownership of technical decisions, architecture reviews, team leadership and a regular progress report to founders. What's included should be written down before you start." },
      { q: "What is not included in a fractional CTO's fee?", a: "Usually the developers, designers and testers, plus cloud hosting, AI usage, paid tools and travel. The fee normally covers the CTO's own time, so ask what else you'll pay for before you compare quotes." },
      { q: "Can a fractional CTO work remotely?", a: "Yes. Most fractional CTOs work remotely, with regular calls and written updates. What matters is overlap with your working hours and how quickly they respond to urgent issues." },
      { q: "Is a fractional CTO worth it for an early-stage startup?", a: "Usually yes, if you're about to spend money on development or hire your first engineers. One bad architecture or hiring decision costs more than months of fractional leadership." },
      { q: "How many hours a week does a fractional CTO work?", a: "It depends on the engagement. Many work one to two days a week, with availability for urgent issues." },
      { q: "When should a startup hire a full-time CTO instead?", a: "When technology is the business at scale and you need a leader in every decision, every day. A fractional CTO often prepares that transition and helps hire the full-time person." },
    ],
  },

  "rag-support-assistant-case-study": {
    title: "How I Built a RAG Support Bot That Handles 85% of Tier-1 Queries",
    seoTitle: "RAG Support Bot Case Study: 85% of Tier-1 Queries Handled",
    description:
      "How a RAG AI support assistant for a FinTech startup reached 85% of tier-1 queries and 92% satisfaction: retrieval, guardrails, PII masking and lessons.",
    keywords: ["RAG chatbot for customer support", "RAG customer support case study", "AI support assistant fintech", "production RAG chatbot"],
    datePublished: "2026-11-24",
    dateModified: "2026-12-25",
    readMinutes: 5,
    icon: "smart_toy",
    related: [
      ["/services/ai-legacy-integration", "Add AI to existing software"],
      ["/services/ai-infrastructure", "AI infrastructure & LLMOps"],
      ["/services/ai-readiness-review", "AI readiness review"],
      ["/research", "Is your AI ready for production? 7 checks"],
      ["/services/ai-integration", "AI integration & RAG development"],
      ["/case-studies/gen-ai", "Generative AI support engine case study"],
    ],
    answer:
      "The bot works because it doesn't guess. It answers from the company's own policy documents and live transaction data (retrieval-augmented generation, or RAG). It masks personal data before anything reaches the model, and it checks internal systems before answering account questions. For a FinTech startup, that took the assistant to about 85% of tier-1 queries handled with about 92% customer satisfaction.",
    body: `## What was the problem?
The startup's support team couldn't keep up with ticket growth. Most tickets were repetitive tier-1 questions about policies, transaction status and account basics. In FinTech, a wrong answer isn't just annoying: it's a compliance and trust problem. So "just add a chatbot" wasn't an option.

## Why RAG instead of a plain chatbot?
A plain LLM answers from what it learned in training, which means it can sound confident and be wrong. RAG changes the job: first *retrieve* the relevant facts from your own sources, then *generate* an answer grounded in them. The idea comes from a [2020 research paper by Lewis and others](https://arxiv.org/abs/2005.11401). For support, that means answers that match the company's actual policies, and that can be updated by updating a document instead of retraining a model.

## How does the system work?
1. **Retrieval:** hybrid search (keyword + semantic) over the policy documents. Keyword search catches exact terms like fee names and product codes. Semantic search catches questions phrased in the customer's own words.
2. **Live data:** for account and transaction questions, an agent calls internal APIs to check the real status before answering, instead of answering from documents alone.
3. **Safety layer:** PII masking strips personal data before it reaches the model, and guardrails keep answers inside approved topics.
4. **Generation:** GPT-4o writes the answer from the retrieved context, orchestrated with LangChain, with a vector database behind the semantic search.

## What made the difference in production?
- **Hybrid retrieval beat semantic-only search.** Support questions are full of exact terms that pure embeddings can miss. [Anthropic's retrieval tests](https://www.anthropic.com/engineering/contextual-retrieval) describe the same strength of keyword search for identifiers and technical terms.
- **Grounding in live data.** "Where is my transfer?" can't be answered from a PDF.
- **Safety by design, not as an afterthought.** PII masking and guardrails were part of the architecture from day one, which matters even more in a regulated industry. The [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/) is a useful checklist here.
- **Measuring the right things:** share of tier-1 queries resolved, customer satisfaction and cost per ticket, not just "the bot replied".

## What were the results?
| Metric | Result |
| Tier-1 queries handled by the assistant | ~85% |
| Customer satisfaction | ~92% |

Both figures are confirmed in the client's own review, which you can [read on the About page](/about#client-reviews).

## Is RAG right for your support team?
RAG is a strong fit when you have repetitive questions, answers that live in documents or systems you control, and a real cost to wrong answers. It's a weaker fit when most tickets need human judgment, or when your knowledge base doesn't exist yet. Fix that first. [See the full case study](/case-studies/gen-ai).

A support bot is only one shape this takes. On a US multi-vendor platform I lead, the AI work sits inside the product as workflows rather than a chat window. That's in the [multi-vendor SaaS case study](/case-studies/saas-scaling).`,
    faq: [
      { q: "What is RAG in simple terms?", a: "The AI looks up the relevant facts in your own documents and data first, then writes the answer from them, instead of relying on memory." },
      { q: "Can a RAG chatbot hallucinate?", a: "Less, because it answers from retrieved sources, but not never. That's why guardrails, live data checks and a clear handoff to a human matter." },
      { q: "How do you keep customer data safe with an LLM?", a: "Mask personal data before it reaches the model, limit which systems the agent can call, and keep answers inside approved topics." },
      { q: "Which LLM should I use for a support chatbot?", a: "It depends on cost, latency and data rules. This project used GPT-4o, but the retrieval and safety design matter more than the model choice." },
      { q: "How much does a RAG chatbot cost to build?", a: "Published 2026 figures vary with scope: RaftLabs puts [a chatbot that answers from your own documents](https://www.raftlabs.com/blog/ai-development-cost) at about $15,000 to $30,000 and [a larger enterprise RAG platform](https://www.raftlabs.com/blog/rag-development-cost) at $45,000 to $80,000, with running costs of roughly $300 to $2,500 a month. A small, well-scoped first version is the cheaper way to prove value." },
      { q: "How long does it take to build a RAG support assistant?", a: "A focused first version usually takes a few weeks from data review to testing with real questions. Most of the time goes into preparing the content, evaluation and guardrails rather than wiring up the model." },
      { q: "How do you measure whether a RAG chatbot is working?", a: "Track resolution rate for the questions it should answer, correctness on a fixed evaluation set (including questions it should refuse), customer satisfaction, escalation rate and cost per conversation. In this case study the assistant handled about 85% of tier-1 queries with about 92% satisfaction." },
      { q: "What data does a RAG chatbot need?", a: "Accurate, current documents for the questions you want it to answer, such as help articles, policies and product information, plus permission rules about who may see what. Gaps or outdated content in the source show up directly as wrong answers." },
      { q: "What's the difference between RAG and fine-tuning?", a: "RAG retrieves relevant documents at question time and gives them to the model, so answers can cite current content and updates don't require retraining. Fine-tuning changes the model's behavior or style and is a poor way to keep facts current. Most support assistants start with RAG." },
      { q: "Can a RAG assistant hand over to a human?", a: "It should. Good designs escalate to a person when confidence is low, the question is sensitive or the customer asks for one, and pass the conversation context along so the customer doesn't repeat themselves." },
    ],
  },

  "upgrade-legacy-php-without-downtime": {
    title: "Upgrading Legacy PHP/Laravel Without Downtime: A Playbook",
    seoTitle: "Upgrading Legacy PHP/Laravel Without Downtime: A Playbook",
    description:
      "How to upgrade an old PHP framework, PHP and MySQL in stages without stopping sales. The playbook behind ~60% faster pages and ~$6,000/month saved.",
    keywords: ["upgrade legacy PHP application", "Laravel upgrade without downtime", "should I rewrite my legacy PHP app", "PHP modernization"],
    datePublished: "2026-11-24",
    dateModified: "2026-12-25",
    readMinutes: 5,
    icon: "build",
    related: [
      ["/services/ai-legacy-integration", "Add AI to a legacy system"],
      ["/services/legacy-modernization", "Legacy PHP & Laravel modernization"],
      ["/case-studies/platform-modernization", "Legacy platform modernization case study"],
    ],
    answer:
      "Don't rewrite. Upgrade in stages: framework, then PHP, then MySQL, each step tested and released on its own. In between, fix the slowest queries and move heavy work into background jobs. Put a real release process (Git workflow, CI/CD, code review) in place first, so every step is safe. On an Australian retailer's e-commerce + CRM platform serving about 1M users, this approach delivered about 60% faster load times and about $6,000/month (about $72,000/year) lower server costs, without stopping sales.",
    body: `## Should I rewrite my legacy PHP app or upgrade it?
Usually upgrade. A rewrite means months of building what you already have, while the old system still needs fixing and the business still needs features. Rewrites make sense only when the core design truly can't support where the business is going. In my experience, most "we need a rewrite" situations are really "we need upgrades, performance work and a release process." Two good reads on why: Joel Spolsky on [never rewriting from scratch](https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/) and Martin Fowler on [replacing old systems gradually](https://martinfowler.com/bliki/StranglerFigApplication.html).

## What did the starting point look like?
- An outdated PHP framework on old PHP and MySQL versions.
- Slow pages and slow queries.
- Heavy processes taking the server down during traffic spikes.
- Rising server bills.
- No proper release process, so every change felt risky.

## Step 1: make change safe before changing anything
Set up a Git workflow, CI/CD and code review. That sounds slow, but it's what makes every later step fast. Without it, each upgrade is a gamble.

## Step 2: upgrade in stages, not all at once
Framework, PHP and MySQL were each upgraded as a separate, tested step. Small steps mean small risks. If something breaks, you know exactly which change caused it, and you can roll it back.

## Step 3: fix the slowest queries first
A small number of queries usually cause most of the slowness. Find them, optimize them and index properly. This is often the cheapest speed win available.

## Step 4: move heavy work out of the request
Reports, imports, emails and other heavy processes were moved into background jobs (in Laravel, that's [queues](https://laravel.com/docs/13.x/queues)). Pages stay fast, and traffic spikes stop taking the server down.

## Step 5: only then, add features that make money
With a stable base, the team shipped revenue features: abandoned-cart recovery, discounts and loyalty points. Security hardening and SEO fixes came along with them.

## What were the results?
| Metric | Result |
| Load times | ~60% faster |
| Server costs | ~$6,000/month lower (~$72,000/year) |
| Scale | Stable for ~1M users |
| Downtime during traffic spikes | None |

[Read the full case study](/case-studies/platform-modernization).`,
    faq: [
      { q: "How long does a legacy PHP upgrade take?", a: "It depends on the size of the codebase and how far behind it is. Staged upgrades let you see improvements early instead of waiting for one big launch." },
      { q: "Can you upgrade a PHP application without downtime?", a: "Yes. Small, tested releases with CI/CD and a rollback plan are what make that possible." },
      { q: "Will upgrading PHP alone make my site faster?", a: "Newer PHP versions help, but the biggest wins usually come from slow queries and moving heavy work into background jobs." },
      { q: "Do I need to switch away from PHP?", a: "Rarely. Modern PHP and Laravel run large, fast products. The problem is usually the version, the queries and the process, not the language." },
      { q: "How much does a legacy PHP upgrade cost?", a: "Published 2026 figures for London from [Kolonell](https://kolonell.com/en/blog/legacy-php-application-rewrite-cost-london-2026) put a code and architecture audit at \u00a33,000 to \u00a39,000 and an upgrade to PHP 8.3 at \u00a314,000 to \u00a340,000, with full incremental rewrites much higher. Costs depend mostly on test coverage, dependencies and how far behind the versions are." },
      { q: "Which PHP version should I upgrade to?", a: "One that still receives security support on [php.net's supported versions list](https://www.php.net/supported-versions.php). PHP 8.2's security support ends on December 31, 2026 and PHP 8.3's on December 31, 2027, so 8.3 or newer is the sensible target now. If you use Laravel, its version sets the minimum: Laravel 13 needs PHP 8.3." },
      { q: "How do you upgrade the database without downtime?", a: "Use backward-compatible migrations in stages: add new columns or tables first, deploy code that works with both old and new shapes, backfill data, switch over, and only then remove the old structure. Large tables may need online schema-change tools." },
      { q: "What is the strangler fig pattern?", a: "A way to modernize a legacy system piece by piece: new code takes over one area at a time while the old system keeps running the rest, until the old parts can be switched off. It avoids a risky big-bang rewrite." },
      { q: "Do I need tests before upgrading legacy PHP?", a: "Ideally, yes, at least for the flows that make money, such as signup, login, checkout and billing. If there are none, writing a small set of end-to-end tests for those flows first is usually the cheapest insurance for the whole upgrade." },
      { q: "How do you roll back if an upgrade goes wrong?", a: "Release each step separately with a tested rollback path: the previous build kept ready to redeploy, database changes that stay backward-compatible, and feature flags to switch new behavior off without a deploy." },
    ],
  },
};

export const blogSlugs = Object.keys(blogPosts);

// Articles relevant to each service page (shown as "Related reading").
export function postsForPath(path) {
  return Object.entries(blogPosts).filter(([, p]) => p.related.some(([href]) => href === path));
}
