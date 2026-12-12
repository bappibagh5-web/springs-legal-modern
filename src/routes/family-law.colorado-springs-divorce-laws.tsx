import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/site/Layout";
import { TestimonialsSection } from "@/site/blocks";
import { SITE, practiceArea, practiceService, updatedFor } from "@/site/site";
import { pageHead, webPage, faqPage, serviceNode, breadcrumbs } from "@/lib/seo";
import { Phone, ChevronDown, ArrowRight } from "lucide-react";

/*
 * /family-law/colorado-springs-divorce-laws
 * Guide: "colorado springs divorce laws" (1,600/mo). The rules page; the divorce lawyer page is the
 * service page and the El Paso County court guide is the procedure page.
 * Statute quotes read 2026-12-12 on colorado.public.law (2024 edition). Fees read the same day on the
 * Colorado Judicial Branch List of Fees and E-Filing page. Response deadline and automatic orders
 * from JDF 1012 (rev. August 27, 2025). Every legal statement is tied to a source in `sources`.
 */

const PATH = "/family-law/colorado-springs-divorce-laws";
const area = practiceArea("family-law");
const service = practiceService(PATH);
const UPDATED = updatedFor(PATH);

const LAW = (section: string) => `https://colorado.public.law/statutes/crs_${section}`;
const FCF400 = "https://www.coloradojudicial.gov/es/media/11126";
const FCF300A =
  "https://www.coloradojudicial.gov/sites/default/files/2025-07/FCF%20300A%20Mediation%20ADR%20Order%20FJ%20signed.pdf";
const JDF1012 = "https://www.coloradojudicial.gov/sites/default/files/2025-08/JDF1012.pdf";
const FEES = "https://www.coloradojudicial.gov/self-help/list-fees";

type Law = { cite: string; text: string; plain: string; url: string };
type Block =
  | { p: string }
  | { law: Law }
  | { steps: string[] }
  | { bullets: string[] }
  | { link: { label: string; to: string } };
type Sec = { id: string; q: string; answer: string; blocks: Block[] };

const content = {
  meta: {
    title: "Colorado Springs Divorce Laws: 2026 Guide | Kohn Law",
    description:
      "Colorado divorce laws in Colorado Springs: the 91-day residency rule, no-fault grounds, automatic court orders, property division, annulment and El Paso County court fees.",
  },
  eyebrow: "Family Law · El Paso County",
  h1: "Colorado Springs Divorce Laws",
  answer:
    "Divorces in Colorado Springs follow Colorado state law, mainly C.R.S. Title 14, Article 10, and are filed in El Paso County District Court. One spouse must live in Colorado for 91 days before filing. The only ground is that the marriage is irretrievably broken. The court cannot enter the decree until 91 days after the other spouse is brought into the case.",
  keyFacts: [
    "One spouse must be domiciled in Colorado for 91 days before filing (C.R.S. 14-10-106).",
    "Colorado is a no-fault state. The only ground is that the marriage is irretrievably broken.",
    "The decree cannot enter until 91 days after the court gets jurisdiction over the other spouse.",
    "Once the papers are served, automatic orders bar both spouses from hiding marital property, taking the children out of Colorado or dropping insurance.",
    "The other spouse has 21 days to respond, or 35 days if served outside Colorado.",
    "El Paso County court fees: $260 to file a divorce and $146 to respond.",
    "Marital property is divided equitably, which can differ from 50/50, and misconduct is not considered.",
  ],
  sections: [
    {
      id: "residency",
      q: "How long do you have to live in Colorado to get divorced?",
      answer:
        "At least 91 days. One spouse must be domiciled in Colorado for the 91 days before the case is filed. If you have children, they must have lived in Colorado for at least 182 days, or since birth, for a Colorado court to decide custody.",
      blocks: [
        {
          law: {
            cite: "C.R.S. § 14-10-106(1)(a)(I)",
            text: "The court finds that one of the parties has been domiciled in this state for ninety-one days next preceding the commencement of the proceeding;",
            plain:
              "Only one spouse has to meet the rule. A spouse who moved away can still be divorced in Colorado if the other spouse has lived here for 91 days.",
            url: LAW("14-10-106"),
          },
        },
        {
          p: "The children's rule comes from the Colorado Judicial Branch divorce guide (JDF 1010). Children must have lived in Colorado for at least 182 days, or since birth, before a Colorado court can make custody orders.",
        },
      ],
    },
    {
      id: "grounds",
      q: "What are the grounds for divorce in Colorado?",
      answer:
        "There is one ground: the marriage is irretrievably broken. Colorado is a no-fault state, so you do not have to prove adultery, cruelty or any other wrongdoing. Your spouse cannot stop the divorce by refusing to agree.",
      blocks: [
        {
          law: {
            cite: "C.R.S. § 14-10-110(1)",
            text: "If both of the parties by petition or otherwise have stated under oath or affirmation that the marriage is irretrievably broken or one of the parties has so stated and the other has not denied it, there is a presumption of such fact...",
            plain:
              "When one spouse says the marriage is broken and the other does not deny it, the court presumes it is true.",
            url: LAW("14-10-110"),
          },
        },
        {
          p: "If your spouse denies under oath that the marriage is broken, the court looks at the circumstances and the chance of reconciliation. It can decide right away, or postpone the hearing for 35 to 63 days and suggest counseling (C.R.S. 14-10-110(2)). After that, it makes the finding.",
        },
      ],
    },
    {
      id: "waiting-period",
      q: "Is there a waiting period for divorce in Colorado?",
      answer:
        "Yes. The court cannot enter a decree until at least 91 days after it gets jurisdiction over the other spouse. The clock starts when your spouse is served, signs a waiver of service, or files with you as a co-petitioner.",
      blocks: [
        {
          law: {
            cite: "C.R.S. § 14-10-106(1)(a)(III)",
            text: "The court finds that ninety-one days or more have elapsed since it acquired jurisdiction over the respondent...",
            plain:
              "Even a fully agreed divorce takes at least 91 days. Filing jointly starts the clock on the filing date, so it is often the fastest route.",
            url: LAW("14-10-106"),
          },
        },
        {
          p: "In El Paso County, the court's case management order sets the first deadlines (FCF 400). The parenting class and the initial status conference fall within 42 days of filing. Sworn financial disclosures are due within 42 days of service.",
        },
        {
          link: {
            label: "How long each stage takes in El Paso County",
            to: "/family-law/el-paso-county-family-court-guide",
          },
        },
      ],
    },
    {
      id: "automatic-orders",
      q: "What can't you do once a divorce is filed in Colorado?",
      answer:
        "Once your spouse is served or signs a waiver, an automatic temporary injunction binds you both. Neither spouse may hide, sell or borrow against marital property, take the children out of Colorado, or cancel insurance without consent or a court order.",
      blocks: [
        {
          law: {
            cite: "C.R.S. § 14-10-107(4)(b)(I)(A)",
            text: "Restraining both parties from transferring, encumbering, concealing, or in any way disposing of, without the consent of the other party or an order of the court, any marital property, except in the usual course of business or for the necessities of life...",
            plain:
              "You can keep paying normal bills and living expenses. Large or unusual spending needs your spouse's agreement or the court's approval.",
            url: LAW("14-10-107"),
          },
        },
        {
          bullets: [
            "Property: no transferring, borrowing against, hiding or disposing of marital property, except for ordinary business and living expenses.",
            "Peace: neither spouse may molest or disturb the peace of the other.",
            "Children: neither spouse may take the children out of Colorado without the other's consent or a court order.",
            "Insurance: no canceling, changing or letting lapse health, home, renter's, auto or life insurance. A change needs written consent or a court order, plus 14 days' notice.",
          ],
        },
        {
          p: "The orders are printed on the summons (JDF 1012) and last until the decree, a dismissal or a new court order. To change them, either spouse can file a motion.",
        },
      ],
    },
    {
      id: "response",
      q: "How long does a spouse have to respond to a divorce in Colorado?",
      answer:
        "21 days after being served in Colorado. The deadline is 35 days if your spouse is served outside Colorado or notified by publication. The response fee is $146, unless the court waives it.",
      blocks: [
        {
          p: "These deadlines are printed on the court's summons, JDF 1012. The response form is JDF 1015. If no response is filed, the court may decide the case without that spouse's input.",
        },
        {
          p: "When a spouse cannot be found, the court can allow notice by publication in a local newspaper. The law then gives that spouse 35 days after publication to appear or respond (C.R.S. 14-10-107(4)(a)).",
        },
      ],
    },
    {
      id: "property",
      q: "How is property divided under Colorado divorce law?",
      answer:
        "Colorado divides marital property equitably, so the split aims to be fair and can differ from 50/50. Each spouse keeps their separate property. Affairs and other marital misconduct do not affect the division.",
      blocks: [
        {
          law: {
            cite: "C.R.S. § 14-10-113(1)",
            text: "...shall set apart to each spouse his or her property and shall divide the marital property, without regard to marital misconduct, in such proportions as the court deems just after considering all relevant factors...",
            plain:
              "The court weighs each spouse's contributions, including work as a homemaker, and each spouse's finances after the divorce. It may award the home to the parent who has the children most of the time.",
            url: LAW("14-10-113"),
          },
        },
        {
          p: "Marital property is everything either spouse acquired during the marriage, whoever holds the title. Four kinds of property stay separate (C.R.S. 14-10-113(2)):",
        },
        {
          bullets: [
            "Gifts and inheritances.",
            "Property received in exchange for premarital property, gifts or inheritances.",
            "Property acquired after a decree of legal separation.",
            "Property excluded by a valid agreement, such as a prenuptial agreement.",
          ],
        },
        {
          p: "Growth in separate property during the marriage is marital (C.R.S. 14-10-113(4)). Property is valued as of the decree date, or the date of the property hearing if that comes first (C.R.S. 14-10-113(5)).",
        },
      ],
    },
    {
      id: "support-custody",
      q: "How do Colorado laws handle maintenance, child support and custody?",
      answer:
        "Each has its own statute. Spousal maintenance follows a guideline formula in C.R.S. 14-10-114. Child support follows the income-shares guidelines in C.R.S. 14-10-115. Custody, called the allocation of parental responsibilities, follows the child's best interests under C.R.S. 14-10-124.",
      blocks: [
        {
          p: "Maintenance: the guideline applies to marriages of at least three years with combined income of $240,000 a year or less. It starts at 40% of combined monthly income minus the lower earner's income. When maintenance is not tax-deductible, the result is cut to 80%, or 75% above $10,000 a month combined. The term grows with the length of the marriage.",
        },
        {
          link: {
            label: "Colorado spousal maintenance calculator and guide",
            to: "/family-law/spousal-maintenance",
          },
        },
        {
          p: "Child support: both parents' incomes are combined and the support amount is split by each parent's share. Since March 1, 2026, the worksheet gives each parent a parenting time credit based on their overnights.",
        },
        {
          link: { label: "Child support in Colorado Springs", to: "/family-law/child-support" },
        },
        {
          p: "Custody: parents can agree on a parenting plan, and the court reviews it against the child's best interests. If they cannot agree, the court decides parenting time and decision-making.",
        },
        {
          link: {
            label: "Child custody in Colorado Springs",
            to: "/family-law/allocation-of-parental-responsibilities",
          },
        },
      ],
    },
    {
      id: "legal-separation",
      q: "What is the difference between divorce and legal separation in Colorado?",
      answer:
        "A legal separation divides property, sets support and makes a parenting plan, but you stay legally married. The court grants a separation if one spouse asks for it, unless the other objects. Either spouse can convert it to a divorce 182 days after the separation decree.",
      blocks: [
        {
          law: {
            cite: "C.R.S. § 14-10-120(2)",
            text: "No earlier than one hundred eighty-two days after entry of a decree of legal separation, on motion of either party and proof that a notice has been mailed to the other party at his or her last-known address, the court shall convert the decree of legal separation to a decree of dissolution of marriage...",
            plain:
              "After 182 days, conversion is not up to the judge. If either spouse files the motion and mails notice, the court must convert it.",
            url: LAW("14-10-120"),
          },
        },
        {
          p: "The residency rule, the 91-day waiting period and the $260 filing fee are the same for both. Property either spouse acquires after a legal separation decree is separate property (C.R.S. 14-10-113(2)(c)).",
        },
      ],
    },
    {
      id: "without-court",
      q: "Can you get divorced in Colorado without going to court?",
      answer:
        "Sometimes. Colorado lets the court enter final orders on sworn affidavits, without a hearing, when the spouses agree on everything. The 91-day waiting period still applies, and the court can still require a hearing.",
      blocks: [
        {
          law: {
            cite: "C.R.S. § 14-10-120.3(1)",
            text: "Final orders in a proceeding for dissolution of marriage or legal separation may be entered upon the affidavit of either or both parties when:",
            plain:
              "Every condition below has to be met. If one is missing, plan on at least one court appearance.",
            url: LAW("14-10-120.3"),
          },
        },
        {
          bullets: [
            "There are no minor children and no pregnancy, or both spouses have lawyers and a signed agreement on parenting and child support.",
            "The other spouse was properly served.",
            "No facts are in dispute.",
            "There is no marital property to divide, or the spouses have signed an agreement dividing it.",
          ],
        },
        {
          p: "Filing the affidavit does not shorten the waiting period (C.R.S. 14-10-120.3(2)). In El Paso County, parents of children under 18 still take the parenting class, which the case management order requires in every case.",
        },
      ],
    },
    {
      id: "annulment",
      q: "Can you get an annulment in Colorado?",
      answer:
        "Yes, if the marriage was invalid from the start. Colorado calls this a declaration of invalidity. Most grounds have strict deadlines, often six months after you learned of the problem. The filing fee is the same $260 as a divorce.",
      blocks: [
        {
          bullets: [
            "Lack of capacity to consent, including from alcohol or drugs: within 6 months of learning of it.",
            "Fraud that goes to the essence of the marriage: within 6 months of learning of it.",
            "Duress, or a marriage entered as a jest or dare: within 6 months of learning of it.",
            "Inability to consummate that the other spouse did not know about: within 1 year of learning of it.",
            "Underage marriage without the required consent: within 24 months of the marriage.",
            "Prohibited marriages, such as bigamy or close relatives: any time before either spouse dies.",
          ],
        },
        {
          p: "These grounds and deadlines are in C.R.S. 14-10-111. An invalid marriage is treated as invalid from the wedding date. The court still divides property, sets support and makes parenting orders, as in a divorce (C.R.S. 14-10-111(5) and (6)).",
        },
      ],
    },
    {
      id: "common-law",
      q: "Does Colorado recognize common-law marriage?",
      answer:
        "Yes. Colorado still recognizes common-law marriage. A common-law marriage that began on or after September 1, 2006 counts only if both partners were at least 18. The marriage also must not be one the law prohibits.",
      blocks: [
        {
          law: {
            cite: "C.R.S. § 14-2-109.5(1)",
            text: "A common law marriage entered into on or after September 1, 2006, shall not be recognized as a valid marriage in this state unless, at the time the common law marriage is entered into: (a) Each party is eighteen years of age or older; and (b) The marriage is not prohibited...",
            plain:
              "A valid common-law marriage is a legal marriage. Ending it goes through the same divorce or legal separation process, with the same property and support rules.",
            url: LAW("14-2-109.5"),
          },
        },
        {
          p: "Whether a common-law marriage exists is often the first disputed issue. If one partner denies there was a marriage, the court has to decide that before it can divide property or award maintenance.",
        },
      ],
    },
    {
      id: "fees",
      q: "What are the court fees for a divorce in El Paso County?",
      answer:
        "The filing fee for a divorce, legal separation or annulment is $260. The other spouse pays $146 to respond. E-filing adds $18 per filing. If you cannot afford the fees, you can ask the court to waive them.",
      blocks: [
        {
          bullets: [
            "Petition for divorce, legal separation or annulment: $260.",
            "Response: $146.",
            "Custody (APR) petition outside a divorce: $252.",
            "Motion to modify a decree or final order (after 60 days): $105.",
            "E-filing for people without a lawyer: $18 per filing, charged only when the court accepts it.",
            "Fee waiver: forms JDF 205 and JDF 206. You cannot e-file with a fee waiver.",
          ],
        },
        {
          p: "These are the statewide fees set by C.R.S. 13-32-101, from the Colorado Judicial Branch fee list. A 2026 law, HB26-1422, changes the divorce docket fee starting July 1, 2027, so check the fee list before you file. Mediation in El Paso County costs $150 per party for the first two hours (FCF 300A).",
        },
      ],
    },
  ] as Sec[],
  local: {
    id: "el-paso-county",
    heading: "How these laws apply in El Paso County",
    intro:
      "Divorces in Colorado Springs are filed with El Paso County District Court, part of the 4th Judicial District, at the Judicial Building, 270 S. Tejon Street. Here is how a case moves under the rules above.",
    steps: [
      "File the petition (JDF 1011) and case information sheet (JDF 1000) at the Clerk's Office in Room S101 or by e-filing, and pay $260.",
      "Serve your spouse with the summons (JDF 1012), or have them sign a waiver of service (JDF 1013). The automatic orders and the 91-day clock start here.",
      "Your spouse files a response (JDF 1015) within 21 days, or 35 days if served outside Colorado.",
      "Complete the parenting class and the initial status conference within 42 days of filing, and exchange financial disclosures within 42 days of service (FCF 400).",
      "Try to settle property, support and the parenting plan at mediation before any contested hearing (FCF 300A).",
      "Submit a signed agreement or go to a permanent orders hearing. The decree enters no sooner than 91 days after service.",
    ],
    help: "The El Paso County Self-Help Center, also in Room S101, can explain forms but cannot give legal advice.",
  },
  related: [
    { label: "Divorce lawyer in Colorado Springs", to: "/family-law/divorce-separation" },
    {
      label: "El Paso County family court guide",
      to: "/family-law/el-paso-county-family-court-guide",
    },
    { label: "Colorado spousal maintenance calculator", to: "/family-law/spousal-maintenance" },
    { label: "Child support in Colorado Springs", to: "/family-law/child-support" },
    {
      label: "Child custody in Colorado Springs",
      to: "/family-law/allocation-of-parental-responsibilities",
    },
    {
      label: "How protection orders affect custody in Colorado",
      to: "/family-law/protection-orders-and-custody",
    },
  ],
  faq: [
    {
      q: "Can I remarry right after my Colorado divorce is final?",
      a: "Yes. Colorado has no waiting period after the decree. A decree of dissolution is final when the court enters it (C.R.S. 14-10-120(1)).",
    },
    {
      q: "Can my spouse stop the divorce by refusing to sign?",
      a: "No. If your spouse denies the marriage is broken, the court can postpone the hearing for 35 to 63 days and suggest counseling. After that, it decides whether the marriage is irretrievably broken (C.R.S. 14-10-110(2)).",
    },
    {
      q: "Does adultery affect a divorce in Colorado?",
      a: "Not for dividing property. Colorado law divides marital property without regard to marital misconduct (C.R.S. 14-10-113(1)). You also do not need to prove adultery to get divorced.",
    },
    {
      q: "Do I have to file my divorce in El Paso County?",
      a: "You file in the county where you or your spouse lives. If either of you lives in Colorado Springs or elsewhere in El Paso County, you can file at the Judicial Building at 270 S. Tejon Street.",
    },
  ],
  sources: [
    {
      label: "C.R.S. § 14-10-106 (residency, grounds, 91-day waiting period, legal separation)",
      url: LAW("14-10-106"),
    },
    {
      label: "C.R.S. § 14-10-107 (service, publication, automatic temporary injunction)",
      url: LAW("14-10-107"),
    },
    { label: "C.R.S. § 14-10-110 (irretrievable breakdown)", url: LAW("14-10-110") },
    {
      label: "C.R.S. § 14-10-111 (declaration of invalidity, or annulment)",
      url: LAW("14-10-111"),
    },
    { label: "C.R.S. § 14-10-113 (division of property)", url: LAW("14-10-113") },
    { label: "C.R.S. § 14-10-114 (spousal maintenance)", url: LAW("14-10-114") },
    {
      label: "C.R.S. § 14-10-115 (child support), as amended by HB25-1159, effective March 1, 2026",
      url: "https://leg.colorado.gov/laws/session-laws/HB25-1159/334/download",
    },
    {
      label: "C.R.S. § 14-10-120 (decree; converting a legal separation)",
      url: LAW("14-10-120"),
    },
    { label: "C.R.S. § 14-10-120.3 (decree upon affidavit)", url: LAW("14-10-120.3") },
    { label: "C.R.S. § 14-10-124 (best interests of the child)", url: LAW("14-10-124") },
    { label: "C.R.S. § 14-2-109.5 (common-law marriage)", url: LAW("14-2-109.5") },
    { label: "Colorado Judicial Branch, List of Fees (C.R.S. 13-32-101)", url: FEES },
    {
      label: "Colorado Judicial Branch, E-Filing for Non-Attorneys",
      url: "https://www.coloradojudicial.gov/e-filing-non-attorneys",
    },
    {
      label: "Colorado Judicial Branch, Divorce or Legal Separation (JDF 1010 process guide)",
      url: "https://www.coloradojudicial.gov/self-help/divorce-and-separation/divorce-or-legal-separation",
    },
    {
      label: "JDF 1012, Summons (divorce or legal separation), rev. August 27, 2025",
      url: JDF1012,
    },
    {
      label:
        "4th Judicial District, Domestic Relations Case Management Order (FCF 400), rev. 08/2026",
      url: FCF400,
    },
    { label: "4th Judicial District, Mediation/ADR Order (FCF 300A)", url: FCF300A },
    {
      label: "Colorado Judicial Branch, El Paso County Judicial Building",
      url: "https://www.coloradojudicial.gov/location/el-paso-county-judicial-building",
    },
  ],
  cta: {
    title: "Talk to Erica Bertini about your divorce.",
    body: "Erica leads our family law practice in Colorado Springs. She will explain how these laws apply to your property, support and children, and what to do first. The consultation is confidential.",
  },
};

export const Route = createFileRoute("/family-law/colorado-springs-divorce-laws")({
  head: () =>
    pageHead({
      path: PATH,
      ...content.meta,
      jsonLd: [
        webPage({
          path: PATH,
          name: content.meta.title,
          description: content.meta.description,
          modified: UPDATED,
        }),
        faqPage(content.faq.map((f) => ({ q: f.q, a: [f.a] }))),
        serviceNode({ path: PATH, name: service.title, serviceType: area.title }),
        breadcrumbs([
          { name: "Home", path: "/" },
          { name: area.title, path: area.path },
          { name: service.title, path: PATH },
        ]),
      ],
    }),
  component: Page,
});

function Page() {
  const C = content;
  const toc = [
    ...C.sections.map((s) => ({ id: s.id, label: s.q })),
    { id: C.local.id, label: C.local.heading },
    { id: "faq", label: "Common questions" },
  ];
  return (
    <PageShell>
      {/* Hero */}
      <section className="bg-ink text-white">
        <div className="container-page py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/family-law" className="hover:text-white">
              Family Law
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">Colorado Springs Divorce Laws</span>
          </nav>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">
            {C.eyebrow}
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl font-semibold leading-[1.1] md:text-5xl">
            {C.h1}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/85">{C.answer}</p>
          <CtaButtons />
          <p className="mt-8 text-xs text-white/55">
            Written by The Kohn Law Firm · Updated {formatDate(UPDATED)}
          </p>
        </div>
      </section>

      <div className="container-page grid gap-12 pt-14 md:pt-20 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="min-w-0 max-w-3xl">
          {/* Key facts */}
          <aside className="rounded-lg border border-border bg-surface p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
              Key facts
            </h2>
            <ul className="mt-4 space-y-3">
              {C.keyFacts.map((f, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </aside>

          {C.sections.map((s) => (
            <QSection key={s.id} s={s} />
          ))}

          {/* El Paso County */}
          <section id={C.local.id} className="scroll-mt-28 pt-14">
            <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
              {C.local.heading}
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-foreground">{C.local.intro}</p>
            <ol className="mt-6 space-y-4">
              {C.local.steps.map((st, i) => (
                <li key={i} className="flex gap-4">
                  <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-white text-sm font-semibold text-ink">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-[16px] leading-relaxed text-foreground">{st}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">{C.local.help}</p>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 space-y-6">
            <nav aria-label="On this page" className="rounded-lg border border-border bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
                On this page
              </p>
              <ul className="mt-3 space-y-2">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className="block text-sm leading-snug text-foreground hover:text-brand"
                    >
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="rounded-lg bg-ink p-5 text-white">
              <p className="font-display text-lg font-semibold">Need help with your divorce?</p>
              <p className="mt-2 text-sm text-white/75">
                Speak with Erica Bertini, who leads our family law practice.
              </p>
              <a
                href={SITE.phoneHref}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brass-light"
              >
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
            </div>
          </div>
        </aside>
      </div>

      <TestimonialsSection variant="light" />

      <div className="container-page grid gap-12 pb-14 md:pb-20 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="min-w-0 max-w-3xl">
          {/* Related */}
          <section className="pt-14">
            <h2 className="font-display text-2xl font-semibold text-ink">Related guides</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {C.related.map((r) => (
                <li key={r.to}>
                  <Link
                    to={r.to}
                    className="group flex h-full items-start justify-between gap-3 rounded-lg border border-border bg-white p-4 text-[15px] font-medium text-brand transition-colors hover:border-brass"
                  >
                    <span>{r.label}</span>
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-slate transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section id="faq" className="scroll-mt-28 pt-14">
            <h2 className="font-display text-2xl font-semibold text-ink">Common questions</h2>
            <ul className="mt-5 divide-y divide-border rounded-lg border border-border bg-white">
              {C.faq.map((f, i) => (
                <li key={i}>
                  <details name="divorce-laws-faq" className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="font-display text-lg font-medium text-ink">{f.q}</span>
                      <ChevronDown className="h-5 w-5 shrink-0 text-slate transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </section>

          {/* Sources */}
          <section className="pt-14">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
              Sources
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              {C.sources.map((s) => (
                <li key={s.url + s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-border underline-offset-4 hover:text-brand"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted-foreground">
              This page explains Colorado law in general terms. It is not legal advice about your
              situation. {SITE.disclaimer}
            </p>
          </section>
        </article>
      </div>

      {/* Bottom CTA */}
      <section className="bg-ink text-white">
        <div className="container-page py-14 md:py-16">
          <h2 className="font-display max-w-2xl text-3xl font-semibold">{C.cta.title}</h2>
          <p className="mt-4 max-w-2xl text-white/80">{C.cta.body}</p>
          <CtaButtons />
        </div>
      </section>
    </PageShell>
  );
}

function QSection({ s }: { s: Sec }) {
  return (
    <section id={s.id} className="scroll-mt-28 pt-14">
      <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">{s.q}</h2>
      <p className="mt-4 text-[17px] font-medium leading-relaxed text-foreground">{s.answer}</p>
      <div className="mt-5 space-y-5">
        {s.blocks.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}
      </div>
    </section>
  );
}

function BlockView({ b }: { b: Block }) {
  if ("p" in b) return <p className="text-[16px] leading-relaxed text-foreground">{b.p}</p>;
  if ("link" in b)
    return (
      <Link
        to={b.link.to}
        className="inline-flex items-center gap-2 text-[15px] font-semibold text-brand hover:text-brass-text"
      >
        {b.link.label} <ArrowRight className="h-4 w-4" />
      </Link>
    );
  if ("bullets" in b)
    return (
      <ul className="space-y-2 pl-1">
        {b.bullets.map((x, i) => (
          <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-foreground">
            <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate" />
            <span>{x}</span>
          </li>
        ))}
      </ul>
    );
  if ("steps" in b)
    return (
      <ol className="list-decimal space-y-2 pl-5 text-[16px] leading-relaxed text-foreground">
        {b.steps.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ol>
    );
  return (
    <figure className="rounded-lg border border-border bg-white p-5">
      <figcaption className="text-xs font-semibold uppercase tracking-[0.14em] text-brass-text">
        <a href={b.law.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
          What the law says · {b.law.cite}
        </a>
      </figcaption>
      <blockquote className="font-display mt-3 border-l-2 border-border pl-4 text-[17px] italic leading-relaxed text-ink">
        "{b.law.text}"
      </blockquote>
      <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
        <span className="font-semibold text-foreground">What it means: </span>
        {b.law.plain}
      </p>
    </figure>
  );
}

function CtaButtons() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Link
        to="/consultation"
        className="inline-flex h-12 items-center rounded-md bg-brass px-6 text-sm font-semibold text-brass-foreground transition-colors hover:bg-brass-light"
      >
        Schedule a Consultation
      </Link>
      <a
        href={SITE.phoneHref}
        className="inline-flex h-12 items-center gap-2 rounded-md border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
      >
        <Phone className="h-4 w-4 text-brass-light" /> {SITE.phone}
      </a>
    </div>
  );
}

function formatDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
