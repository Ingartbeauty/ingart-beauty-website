// English version of ../services.js – keep both in sync when prices or facts change.
// Service subpages. Each item is a separate page: /en/<slug>/
// To edit a text: find the right block and change the text between the quotes or backticks.
// metaTitle  = the browser tab title and the Google result title (max. about 60 characters)
// metaDesc   = the Google result description (about 140–155 characters)
// h1         = the main heading of the page (one per page)
// huSlug     = the slug of the Hungarian page this one is the translation of
// Prices come from the Fresha booking page; if they change there, update them here and in ../services.js.

const PMU = { label: "Permanent makeup", url: "/en/permanent-makeup-budapest/" };
const AEST = { label: "Aesthetic treatments", url: "/en/facial-treatments-budapest/" };

const services = [
  /* ============================ PERMANENT MAKEUP ============================ */
  {
    slug: "permanent-makeup-budapest",
    huSlug: "sminktetovalas-budapest",
    group: "pmu",
    navLabel: "Permanent makeup",
    serviceType: "Permanent makeup (PMU)",
    eyebrow: "Permanent makeup · Budapest, District VI",
    h1: "Permanent makeup in Budapest – <em>the art of natural beauty</em>",
    metaTitle: "Permanent Makeup Budapest – Natural PMU | INGART Beauty",
    metaDesc:
      "Permanent makeup in Budapest, District VI: powder brows, lip blush, eyeliner and lash line enhancement, each individually designed. Book online.",
    lead:
      "At INGART, permanent makeup in Budapest is about harmony, elegance and bringing out what makes you unique. We do not work from templates: every face is different, so every piece of work begins with a design made for you.",
    heroImage: "/images/works/inga-szemoldok-28.jpg",
    heroAlt: "Powder brows permanent makeup at the INGART Beauty salon in Budapest",
    facts: [
      { value: "6–8 weeks", label: "until the touch-up" },
      { value: "1.5–2 years", label: "until the colour refresh" },
    ],
    children: ["powder-brows-budapest", "lip-blush-budapest", "permanent-eyeliner-budapest", "lash-line-enhancement-budapest"],
    childrenTitle: "Choose <em>what to enhance</em>",
    body: `
<h2>As if it had always been yours</h2>
<p>Our aim is a result that is beautiful and that suits the person wearing it. We create permanent makeup that gently enhances the beauty of the face and still looks clean and timeless years later. To do that, we take your proportions, your character and your everyday style into account.</p>
<p>The salon is led by <a href="/en/portfolio/inga-szologhjan/">Inga Szologhjan</a>, an international master PMU artist who also works as a competition judge and trainer. The other members of the team, <a href="/en/portfolio/niki/">Niki</a> and <a href="/en/portfolio/noemi/">Noémi</a>, follow her approach and techniques.</p>

<h2>How long does permanent makeup in Budapest stay beautiful?</h2>
<p>The first treatment is followed by a touch-up 6–8 weeks later. By then the skin has healed completely, so we can see where the shape or the colour needs refining. The touch-up costs 10,000 HUF within 2 months and 25,000 HUF after 2 months. You will find the details in the <a href="/en/prices/">price list</a>.</p>
<p>A colour refresh is something different: it is a later maintenance session, usually recommended within 1.5–2 years, once the colour has faded. We give a 25% discount on a colour refresh within 2 years. When that time comes for you depends on your skin type, your lifestyle and your sun protection. This is why PMU is often called semi-permanent makeup.</p>

<h2>When is it better to wait?</h2>
<ul>
  <li><strong>During pregnancy and breastfeeding</strong> we do not carry out permanent makeup. Hormonal changes can also affect how the pigment is retained, so the result is more beautiful and more predictable once you have finished breastfeeding.</li>
  <li><strong>If you already have permanent makeup</strong>, we need to see the existing work first. Send us a clear photo without makeup and we will tell you whether it can be corrected or whether <a href="/en/permanent-makeup-removal-budapest/">removal</a> is needed first.</li>
</ul>

<h2>What to keep in mind before permanent makeup</h2>
<ul>
  <li>Do not sunbathe or use a sunbed in the week before.</li>
  <li>Do not have peeling or whitening treatments.</li>
  <li>Do not drink alcohol in the 24 hours before.</li>
  <li>In the few hours before, caffeinated drinks, sedatives and painkillers are not recommended.</li>
  <li>Do not take vitamin C in the 4 days before.</li>
</ul>
<p>You will find the details for each area on the <a href="/en/powder-brows-budapest/">brows</a>, <a href="/en/lip-blush-budapest/">lips</a> and <a href="/en/permanent-eyeliner-budapest/">eyelids</a> pages.</p>

<h2>Healing, day by day</h2>
<ol>
  <li><strong>Day 1:</strong> the brows or lips look about 30% darker and stronger than the final result. The skin under the fresh cosmetic tattoo is pink or red, which makes the pigment look darker too. Swelling and redness may also occur.</li>
  <li><strong>Days 2–5:</strong> the area begins to scab and may itch or feel tight. The brows may look darker and thicker.</li>
  <li><strong>Days 5–10:</strong> the dead skin cells begin to flake off, which is a natural process. Do not scratch or pick at the area, as this can lead to loss of colour.</li>
  <li><strong>Days 10–15:</strong> as the scab falls off by itself, it may look as if there were no tattoo underneath. Do not worry, and wait until healing is fully complete.</li>
  <li><strong>Days 15–30:</strong> the pigment continues to oxidise in the skin, so the shape and the colour come back more and more.</li>
</ol>
<p>You will see the final colour after about weeks 4–5.</p>

<h2>What not to do after the treatment</h2>
<ul>
  <li>Do not let water run directly onto the tattoo.</li>
  <li>Do not go to the sauna, swimming pool or steam room.</li>
  <li>Do not use a sunbed, and avoid strong sunlight.</li>
  <li>Do not use face wash, soap or cream on the tattoo.</li>
  <li>Avoid activities that make you sweat for the first 7 days.</li>
  <li>Do not use Vaseline or any other petroleum-based product on it.</li>
  <li>Do not wear makeup on the tattoo for 2 weeks.</li>
  <li>Do not use exfoliants, retinol or AHA acids on the area for 30 days.</li>
  <li>Do not have a facial treatment while healing is in progress.</li>
</ul>`,
    stepsTitle: "How your <em>permanent makeup</em> is created",
    steps: [
      { t: "Design", p: "We talk through what you would like and look at the proportions of your face, your skin tone and your natural colouring." },
      { t: "Pre-drawing", p: "We draw the shape on precisely, so you can see exactly what result to expect once healed." },
      { t: "Pigmentation", p: "We only begin once we agree on every detail and you are sure of your choice." },
      { t: "Touch-up", p: "After 6–8 weeks we refine and even out the healed result." },
    ],
    faq: [
      {
        q: "Do I need a consultation before permanent makeup?",
        a: "A separate consultation is possible, but in most cases it is not necessary. The first appointment begins with detailed, individual design: we plan the shape and the colour together, then show you the expected result with a pre-drawing. We only start tattooing once we agree on everything.",
      },
      {
        q: "What is the difference between a touch-up and a colour refresh?",
        a: "The touch-up is part of the first treatment: it takes place 6–8 weeks after the tattoo and perfects the healed result. The colour refresh is a later maintenance treatment, usually recommended within 1.5–2 years, once the colour has faded.",
      },
      {
        q: "Can I have permanent makeup during pregnancy or breastfeeding?",
        a: "At our salon we do not carry out permanent makeup during pregnancy or breastfeeding. The safety of our guest and her baby comes first, and hormonal changes can also affect how the skin reacts and how the pigment is retained.",
      },
      {
        q: "Can you work over my existing permanent makeup?",
        a: "We need to see the existing tattoo first, and a photo is enough for that. If the earlier work has discoloured, turned greyish or reddish, or is too strong, we recommend removal as a first step so that we can work on a clean base.",
      },
      {
        q: "Why can permanent makeup turn reddish or greyish over time?",
        a: "The colour changes naturally as time passes, which is a normal process with every pigment. Mineral pigments can fade in a warmer, slightly reddish direction, while hybrid pigments can fade towards a cooler, more ashy shade. Skin type, hormones, sunlight and skincare all influence how the colour fades.",
      },
      {
        q: "What should I avoid after permanent makeup?",
        a: "Do not let water run directly onto the tattoo. Do not go to the sauna, swimming pool or steam room, and avoid sunbeds and strong sunlight. Do not use face wash, soap or cream on the tattooed area, and do not apply Vaseline or any other petroleum-based product. Avoid activities that make you sweat for the first 7 days. Do not wear makeup on the tattoo for 2 weeks, and do not use exfoliants, retinol or AHA acids on the area for 30 days. Only come for a facial treatment once healing is complete.",
      },
      {
        q: "How long does permanent makeup take to heal?",
        a: "Brows and eyelids take 4–5 weeks to heal completely. The surface of the lips flakes off in 4–5 days, and the colour settles in 2–3 weeks. Flaking is usually over within 7–10 days, but the final result takes several weeks on every area.",
      },
    ],
    related: ["permanent-makeup-removal-budapest", "lash-lift-budapest", "pmu-training-budapest"],
    cta: { title: "Let us design it <em>together</em>", text: "Book your appointment online, and at your first visit we will plan the shape and the colour together." },
  },

  {
    slug: "powder-brows-budapest",
    huSlug: "szemoldoktetovalas-budapest",
    group: "pmu",
    parent: PMU,
    navLabel: "Powder brows",
    serviceType: "Powder brows (eyebrow tattoo)",
    eyebrow: "Fluffy Brows · Permanent makeup",
    h1: "Powder brows in Budapest – <em>Fluffy Brows</em>",
    metaTitle: "Powder Brows Budapest – Fluffy Brows Eyebrow Tattoo | INGART",
    metaDesc:
      "Powder brows in Budapest, District VI. The soft, shaded Fluffy Brows technique that does not turn blue or green. From 115,000 HUF. Book online.",
    lead:
      "The eyebrows are one of the most defining elements of facial harmony: they frame the face, draw attention to the eyes and give a more youthful look. At INGART Beauty we create powder brows in Budapest with a technique that gives a soft, shaded effect.",
    heroImage: "/images/works/inga-szemoldok-11.jpg",
    heroAlt: "Healed powder brows eyebrow tattoo, Fluffy Brows technique",
    facts: [
      { value: "1.5–2.5 hours", label: "treatment time" },
      { value: "4–5 weeks", label: "full healing" },
      { value: "from 115,000 HUF", label: "depending on the artist" },
    ],
    priceFromHuf: 115000,
    aside: {
      title: "Powder brows",
      rows: [
        ["Technique", "Powder (Fluffy Brows)"],
        ["Price – Inga", "155,000 HUF"],
        ["Price – Niki, Noémi", "115,000 HUF"],
        ["Duration – Inga", "approx. 1.5 hours"],
        ["Duration – Niki, Noémi", "approx. 2–2.5 hours"],
        ["Touch-up", "10,000 HUF"],
        ["Colour refresh", "within 1.5–2 years"],
      ],
      note: "Appointments with Inga can only be requested by phone or message; Niki and Noémi can be booked online on Fresha.",
    },
    worksCat: "szemoldok",
    body: `
<h2>What are powder brows?</h2>
<p>The powder technique enhances the shape of the brows with fine shading, makes them look fuller and gives the face a harmonious frame.</p>
<p>The result can be shaped anywhere from a completely natural, understated effect to a more defined, made-up look, tailored to your wishes and the character of your face.</p>
<p>A great advantage is that it can be used on every skin type, so it offers a solution for a wide range of brows and skin.</p>

<h2>Who do we recommend Fluffy Brows powder brows for?</h2>
<ul>
  <li>If your brows are <strong>sparse or asymmetrical</strong> and you would like to even them out.</li>
  <li>If you would like a <strong>fresher, more groomed overall look</strong> without doing your makeup in the morning.</li>
  <li>If it matters to you that the result follows the character of your face and your style.</li>
</ul>
<p>The result is always individual. Your permanent eyebrows can be made with a very natural, delicate effect or with a more defined, made-up look.</p>

<h2>No blue, no green</h2>
<p>Many people are wary of an eyebrow tattoo because of old, discoloured tattoos. With today's pigments and precise work, the colour does not turn blue or green; it fades naturally and keeps its clean look as it does so.</p>

<h2>Healing, week by week</h2>
<ol>
  <li><strong>Days 1–10:</strong> the colour looks more intense than the final result, then flaking begins.</li>
  <li><strong>After flaking:</strong> the colour is temporarily lighter and may even look as if it had disappeared. This is part of the process.</li>
  <li><strong>Around week 4:</strong> the pigment gradually comes back and the final shade develops.</li>
  <li><strong>Weeks 6–8:</strong> at the touch-up we refine the shape and the colour.</li>
</ol>
<p>During healing, do not soak the treated area and protect it from outside influences, so that the pigment is retained nicely and evenly.</p>

<h2>What to keep in mind before your eyebrow tattoo</h2>
<p>So that your skin is in the right condition and the treatment gives the most beautiful result possible, please follow the preparation steps below.</p>
<ul>
  <li><strong>Sunbathing and sunbeds:</strong> avoid sunbathing and sunbeds in the week before the tattoo. Skin that is irritated or burnt by the sun is not suitable for treatment.</li>
  <li><strong>Peeling and whitening treatments:</strong> in the period before the tattoo, do not have peeling or skin-whitening beauty treatments, especially around the brows.</li>
  <li><strong>Alcohol:</strong> do not drink alcohol in the 24 hours before the tattoo, as it can increase circulation and bleeding during the treatment.</li>
  <li><strong>Caffeinated drinks:</strong> in the few hours before the treatment, avoid coffee, energy drinks and other caffeinated drinks if you can.</li>
  <li><strong>Brow shaping:</strong> do not tint or pluck your brows in the 1–2 weeks before the tattoo. This lets us see the natural hair growth and your own brow shape, which helps us design the right shape.</li>
</ul>
<p><strong>Important:</strong> if there is any irritation, wound or inflammation in the brow area, please let us know before the treatment, as in that case the tattoo has to be postponed.</p>

<h2>Touch-up and colour refresh</h2>
<p>The first treatment is followed by a touch-up, which always costs <strong>10,000 HUF</strong> if you come back within 2 months. After 2 months the touch-up is <strong>25,000 HUF</strong>. We give a 25% discount on a colour refresh within 2 years. You will find the full <a href="/en/prices/">price list here</a>.</p>
`,
    faq: [
      {
        q: "How long does a powder brows appointment take?",
        a: "With Inga the treatment usually takes 1.5 hours, with Niki and Noémi 2–2.5 hours. This includes designing the brows together and the pre-drawing; we only start tattooing once you have approved the shape and the colour.",
      },
      {
        q: "When will I see the final colour?",
        a: "After flaking the colour is temporarily lighter, then it gradually comes back. The final shade develops around the fourth week, which is why we schedule the touch-up for 6–8 weeks.",
      },
      {
        q: "How much does the touch-up cost?",
        a: "The touch-up is always 10,000 HUF if you come back within 2 months. After 2 months it is 25,000 HUF. At the touch-up we check how the pigment has been retained and, if needed, refine the shape or the colour.",
      },
      {
        q: "I already have an old eyebrow tattoo. Can you work over it?",
        a: "Send us a full-face photo without makeup and let us know before you book. If the old tattoo has discoloured or is too strong, we recommend removal first, because new brows will only be beautiful and long-lasting on a clean base.",
      },
    ],
    related: ["lip-blush-budapest", "permanent-eyeliner-budapest", "permanent-makeup-removal-budapest"],
    cta: { title: "Let us find <em>your brow shape</em>", text: "With the pre-drawing you see exactly what it will look like. We only begin if you like it." },
  },

  {
    slug: "lip-blush-budapest",
    huSlug: "ajaktetovalas-budapest",
    group: "pmu",
    parent: PMU,
    navLabel: "Lip blush",
    serviceType: "Lip blush (lip tattoo)",
    eyebrow: "Shik Lips · Permanent makeup",
    h1: "Lip blush in Budapest – <em>Shik Lips</em>",
    metaTitle: "Lip Blush Budapest – Natural Shik Lips | INGART Beauty",
    metaDesc:
      "Lip blush (lip tattoo) in Budapest: fresh colour and an optically corrected shape, with a watercolour or lipstick effect. From 120,000 HUF. Book online.",
    lead:
      "Lip blush in Budapest, the INGART way: it gently enhances the natural beauty of your lips and gives the face a fresh, healthy look. With the right technique the shape can be optically corrected, so the lips look more balanced and more defined.",
    heroImage: "/images/works/inga-ajak-38.jpg",
    heroAlt: "Healed lip blush tattoo with natural-looking colour and contour",
    facts: [
      { value: "1.5–2.5 hours", label: "treatment time" },
      { value: "2–3 weeks", label: "for the colour to settle" },
      { value: "from 120,000 HUF", label: "depending on the artist" },
    ],
    priceFromHuf: 120000,
    aside: {
      title: "Lip blush",
      rows: [
        ["Technique", "Watercolour or lipstick effect"],
        ["Price – Inga", "165,000 HUF"],
        ["Price – Niki, Noémi", "120,000 HUF"],
        ["Duration – Inga", "approx. 1.5 hours"],
        ["Duration – Niki, Noémi", "approx. 2–2.5 hours"],
        ["Touch-up", "10,000 HUF"],
        ["Flaking", "4–5 days"],
      ],
      note: "Appointments with Inga can only be requested by phone or message; Niki and Noémi can be booked online on Fresha.",
    },
    worksCat: "ajak",
    body: `
<h2>A fuller look, without fillers</h2>
<p>Lip blush does not add volume to the lips. With precise design and execution, however, it makes them look fuller: even colour and a clean contour make the mouth appear optically larger, while the overall effect stays natural.</p>

<h2>Lip blush with a watercolour or a lipstick effect?</h2>
<p>We create your lip tattoo in one of two directions, always adapted to your own features.</p>
<ul>
  <li><strong>Watercolour technique:</strong> a soft, sheer wash of colour. It looks like your own lip colour, only brighter and more even.</li>
  <li><strong>Made-up, lipstick effect:</strong> fuller pigmentation for those who would like a more definite permanent lip colour for every day.</li>
</ul>

<h2>What can lip blush correct?</h2>
<p>If the contour is missing, the edge of the lips is pale, the lip shape is asymmetrical or a pigment spot breaks up the even colour, lip pigmentation lets us gently correct the shape and even out the tone.</p>
<p>With the right technique it may also be possible to optically camouflage smaller scars, scars left behind by earlier cold sores, and Fordyce spots.</p>
<p>When choosing the colour and the shape we always take your facial features, the character of your lips and your skin's undertone into account, to achieve a harmonious, natural result.</p>

<h2>How do the lips heal?</h2>
<p>The surface of the lips heals quickly: flaking is usually over in 4–5 days. The colour continues to change after that and needs 2–3 weeks to settle completely. The first treatment is followed by a touch-up 6–8 weeks later.</p>

<h2>What to know before your lip blush appointment</h2>
<p>For a beautiful, even result, there are a few things worth paying attention to before your lip blush treatment.</p>
<ul>
  <li><strong>Sunbathing and sunbeds:</strong> avoid strong sun and sunbeds in the week before the treatment.</li>
  <li><strong>Exfoliation:</strong> in the days before the treatment, do not use exfoliating or skin-lightening products on the lip area.</li>
  <li><strong>Alcohol:</strong> do not drink alcohol in the 24 hours before the treatment.</li>
  <li><strong>Caffeine:</strong> if you can, avoid coffee and energy drinks for a few hours before the treatment.</li>
  <li><strong>Lip care:</strong> in the days before the treatment, moisturise your lips regularly with a nourishing lip balm so that the skin is in good condition.</li>
  <li><strong>Arrive without makeup:</strong> come to the treatment with clean lips, free of lipstick and makeup.</li>
  <li><strong>If you are prone to cold sores:</strong> if you have ever had a cold sore on your lips, be sure to tell us before the treatment. A lip tattoo can activate the virus, so preventive antiviral treatment may be advisable. On a doctor's recommendation, Telviran (aciclovir) tablets can also be used for this. Always ask your own doctor whether preventive treatment is needed, and how and when to take it.</li>
</ul>
<p><strong>Important:</strong> if you have an active cold sore, blister or wound on your lips at the time of the appointment, the tattoo has to be postponed until it has healed completely.</p>

<h2>Touch-up and colour refresh</h2>
<p>The first treatment is followed by a touch-up, which always costs <strong>10,000 HUF</strong> if you come back within 2 months. After 2 months the touch-up is <strong>25,000 HUF</strong>. We give a 25% discount on a colour refresh within 2 years. You will find the full <a href="/en/prices/">price list here</a>.</p>
`,
    faq: [
      {
        q: "Will lip blush make my lips bigger?",
        a: "The treatment does not add volume to the lips. Thanks to the even colour and the precise contour, however, the mouth looks optically fuller and more balanced.",
      },
      {
        q: "How do we choose the colour?",
        a: "We design the colour and the shape together at the first appointment, matched to your facial features and your skin tone. We show you the shape with a pre-drawing and only begin if you like it.",
      },
      {
        q: "When does the final lip blush colour settle?",
        a: "Flaking is over in 4–5 days, and the colour settles completely in 2–3 weeks. The touch-up takes place 6–8 weeks later.",
      },
      {
        q: "What is the difference between the watercolour and the lipstick effect?",
        a: "The watercolour technique gives a soft, sheer wash of colour that enhances the natural lip colour. The lipstick effect is a fuller, more uniform colour that gives a made-up look.",
      },
    ],
    related: ["powder-brows-budapest", "permanent-eyeliner-budapest", "permanent-makeup-removal-budapest"],
    cta: { title: "Fresh, healthy-looking lips <em>every morning</em>", text: "Book your lip blush appointment and let us design the colour together." },
  },

  {
    slug: "permanent-eyeliner-budapest",
    huSlug: "szemhejtetovalas-budapest",
    group: "pmu",
    parent: PMU,
    navLabel: "Permanent eyeliner",
    serviceType: "Permanent eyeliner and eyeshadow tattoo",
    eyebrow: "Golden Eyeshadow · Baby Liner",
    priceFromHuf: 145000,
    bookingDirect: true,
    h1: "Permanent eyeliner in Budapest – <em>Golden Eyeshadow and Baby Liner</em>",
    metaTitle: "Permanent Eyeliner Budapest – Golden Eyeshadow | INGART",
    metaDesc:
      "Permanent eyeliner in Budapest: brown, graduated Golden Eyeshadow, delicate Baby Liner and a thin liner. No blue tones, no smudging. Book your appointment.",
    lead:
      "Permanent eyeliner in Budapest at INGART enhances the natural beauty of the eyes, subtly or more boldly, always matched to the style of the person wearing it. We work mainly with soft, elegant solutions.",
    heroImage: "/images/works/inga-szemhej-06.jpg",
    heroAlt: "Golden Eyeshadow eyeshadow tattoo with brown graduated shading",
    facts: [
      { value: "145,000 HUF", label: "treatment price" },
      { value: "4–5 weeks", label: "full healing" },
      { value: "6–8 weeks", label: "until the touch-up" },
    ],
    aside: {
      title: "Permanent eyeliner",
      rows: [
        ["Techniques", "Golden Eyeshadow, Baby Liner, eyeliner"],
        ["Healing", "4–5 weeks"],
        ["Touch-up", "after 6–8 weeks"],
        ["Price", "145,000 HUF"],
        ["Duration", "approx. 1.5 hours"],
        ["Artist", "Inga Szologhjan"],
      ],
      note: "Permanent eyeliner and eyeshadow tattoos are done by Inga. Appointments with her can only be requested by phone or message.",
    },
    worksCat: "szemhej",
    body: `
<h2>Which permanent eyeliner style suits you?</h2>
<ul>
  <li><strong>Golden Eyeshadow:</strong> brown, graduated shading above the lash line. The colour is deepest at the lashes and fades softly upwards, like a carefully blended eyeshadow.</li>
  <li><strong>Baby Liner:</strong> a delicate optical enhancement of the eyes for those who would like a barely visible yet polished effect.</li>
  <li><strong>Thin eyeliner:</strong> a more definite, classic line along the upper lashes.</li>
</ul>
<p>If you would like fuller-looking lashes without an eyeliner, take a look at <a href="/en/lash-line-enhancement-budapest/">lash line enhancement</a> too.</p>

<h2>No blue tones, no smudging</h2>
<p>Thanks to today's techniques and pigments, an eyeliner tattoo or eyeshadow tattoo does not turn blue, does not blur, and the pigment is not placed too deep in the skin. The result is long-lasting yet natural-looking. In many cases it is as if a perfectly applied, soft everyday makeup were bringing out the eyes.</p>

<h2>Healing</h2>
<p>The eyelids take about 4–5 weeks to heal completely. In the first days the colour is stronger; this is followed by flaking, then the pigment gradually comes back. During healing, do not soak the area and protect it from outside influences. The touch-up takes place 6–8 weeks later.</p>

<h2>What to keep in mind before your eyeliner tattoo</h2>
<p>So that the treatment is comfortable and goes smoothly, please follow the preparation steps below.</p>
<ul>
  <li><strong>Sunbathing and sunbeds:</strong> avoid sunbathing and sunbeds in the week before the tattoo. Burnt or irritated skin is not suitable for treatment.</li>
  <li><strong>Alcohol:</strong> do not drink alcohol in the 24 hours before the tattoo.</li>
  <li><strong>Caffeinated drinks:</strong> in the few hours before the treatment, avoid coffee, energy drinks and other caffeinated drinks if you can.</li>
  <li><strong>Lash extensions:</strong> you cannot wear lash extensions on the day of the treatment. Please have them removed beforehand, as they get in the way of precise work.</li>
  <li><strong>Contact lenses:</strong> if you wear contact lenses, you will need to take them out before the treatment. Bring a lens case with you and, if possible, your glasses too.</li>
</ul>
<p><strong>Important:</strong> if there is any irritation, inflammation or infection around the eyes, please let us know in advance, as in that case the treatment has to be postponed.</p>

<h2>Touch-up and colour refresh</h2>
<p>The first treatment is followed by a touch-up, which always costs <strong>10,000 HUF</strong> if you come back within 2 months. After 2 months the touch-up is <strong>25,000 HUF</strong>. We give a 25% discount on a colour refresh within 2 years. You will find the full <a href="/en/prices/">price list here</a>.</p>
`,
    faq: [
      {
        q: "What is the difference between Golden Eyeshadow, Baby Liner and eyeliner?",
        a: "Golden Eyeshadow is brown, graduated shading on the eyelid. Baby Liner is a delicate optical enhancement of the eyes, while the eyeliner is a more definite line along the lashes. During the design stage we help you choose the one that suits your style.",
      },
      {
        q: "Can permanent eyeliner turn blue?",
        a: "With today's techniques and pigments, permanent eyeliner does not turn blue and does not blur, because the pigment is not placed too deep in the skin.",
      },
      {
        q: "How long does permanent eyeliner take to heal?",
        a: "Full healing takes about 4–5 weeks. The colour is stronger in the first days, then comes the flaking, and after that the colour gradually returns.",
      },
    ],
    related: ["lash-line-enhancement-budapest", "powder-brows-budapest", "lash-lift-budapest"],
    cta: { title: "Defined eyes, <em>even without makeup</em>", text: "Book an appointment, and during the design stage we will choose the technique that suits you." },
  },

  {
    slug: "lash-line-enhancement-budapest",
    huSlug: "szempillasurites-budapest",
    group: "pmu",
    parent: PMU,
    navLabel: "Lash line enhancement",
    serviceType: "Lash line enhancement (lash enhancement tattoo)",
    eyebrow: "Lash line enhancement · Permanent makeup",
    h1: "Lash line enhancement in Budapest – <em>fuller-looking lashes</em>",
    metaTitle: "Lash Line Enhancement Budapest – Invisible Eyeliner | INGART",
    metaDesc:
      "Lash line enhancement in Budapest: fine pigment at the lash roots for a fuller-looking lash line with no visible eyeliner. From 65,000 HUF. Book online.",
    lead:
      "Lash line enhancement in Budapest: fine, natural pigmentation at the roots of the lashes that makes them look fuller and brings out the eyes. No eyeliner is visible, yet your eyes appear larger, more open and more defined.",
    heroImage: "/images/works/inga-szempillasurites-05.jpg",
    heroAlt: "Close-up of an eye with natural-looking lashes after lash line enhancement",
    facts: [
      { value: "1–1.5 hours", label: "treatment time" },
      { value: "from 65,000 HUF", label: "depending on the artist" },
      { value: "4–5 weeks", label: "full healing" },
    ],
    priceFromHuf: 65000,
    aside: {
      title: "Lash line enhancement",
      rows: [
        ["Price – Inga", "95,000 HUF"],
        ["Price – Niki, Noémi", "65,000 HUF"],
        ["Duration", "approx. 1–1.5 hours"],
        ["Touch-up", "10,000 HUF"],
        ["Effect", "natural, with no line"],
      ],
      note: "Appointments with Inga can only be requested by phone or message; Niki and Noémi can be booked online on Fresha.",
    },
    worksCat: "szempillasurites",
    body: `
<h2>What is lash line enhancement?</h2>
<p>Fine, natural pigmentation at the roots of the lashes that makes them look fuller and brings out the eyes. No eyeliner is visible, yet your eyes appear larger, more open and more defined. It is recommended for every eye shape and every age group.</p>
<p>A lash enhancement tattoo is the most understated form of eyelid permanent makeup. The pigment is placed between the lashes, right at the lash roots, so the lash line looks denser and darker. The result is so natural that nobody would guess it is a tattoo.</p>

<h2>Who do we recommend it for?</h2>
<ul>
  <li>If you would like defined eyes <strong>even without makeup</strong>.</li>
  <li>If an eyeliner would be too strong for you, but you feel your lash line is sparse or light.</li>
  <li>If you are trying eyelid permanent makeup for the first time and would like to start with the most delicate option.</li>
</ul>

<h2>Lash line enhancement or eyeliner?</h2>
<p>An eyeliner runs above the lash line and is visible as makeup. Lash line enhancement stays within the line of the lashes, so it reads not as a line but as fuller lash roots – an invisible eyeliner, in effect. If you would like a more definite look, you will find the Golden Eyeshadow and eyeliner options on the <a href="/en/permanent-eyeliner-budapest/">permanent eyeliner</a> page.</p>

<h2>Healing and touch-up</h2>
<p>The eyelid area takes about 4–5 weeks to heal completely. In the first days the colour is stronger, and after flaking the final shade gradually settles. At the touch-up we check how the pigment has been retained and refine it where needed.</p>

<h2>What to keep in mind before lash line enhancement</h2>
<p>So that the treatment is comfortable and goes smoothly, please follow the preparation steps below.</p>
<ul>
  <li><strong>Sunbathing and sunbeds:</strong> avoid sunbathing and sunbeds in the week before the tattoo. Burnt or irritated skin is not suitable for treatment.</li>
  <li><strong>Alcohol:</strong> do not drink alcohol in the 24 hours before the tattoo.</li>
  <li><strong>Caffeinated drinks:</strong> in the few hours before the treatment, avoid coffee, energy drinks and other caffeinated drinks if you can.</li>
  <li><strong>Lash extensions:</strong> you cannot wear lash extensions on the day of the treatment. Please have them removed beforehand, as they get in the way of precise work.</li>
  <li><strong>Contact lenses:</strong> if you wear contact lenses, you will need to take them out before the treatment. Bring a lens case with you and, if possible, your glasses too.</li>
</ul>
<p><strong>Important:</strong> if there is any irritation, inflammation or infection around the eyes, please let us know in advance, as in that case the treatment has to be postponed.</p>

<h2>Touch-up and colour refresh</h2>
<p>The first treatment is followed by a touch-up, which always costs <strong>10,000 HUF</strong> if you come back within 2 months. After 2 months the touch-up is <strong>25,000 HUF</strong>. We give a 25% discount on a colour refresh within 2 years. You will find the full <a href="/en/prices/">price list here</a>.</p>`,
    faq: [
      {
        q: "Will it be obvious that it is a tattoo?",
        a: "Lash line enhancement is done at the roots of the lashes, so it does not show as an eyeliner but as a fuller lash line. The result is natural, and most people do not notice that it is a tattoo.",
      },
      {
        q: "How long does the treatment take?",
        a: "Lash line enhancement takes about 1–1.5 hours.",
      },
      {
        q: "How is lash line enhancement different from eyeliner?",
        a: "An eyeliner is a line running above the lashes that is visible as makeup. With lash line enhancement the pigment is placed between the lashes, so the effect is denser lash roots with no line.",
      },
    ],
    related: ["permanent-eyeliner-budapest", "lash-lift-budapest", "powder-brows-budapest"],
    cta: { title: "Defined eyes, <em>without a single line</em>", text: "Book your lash line enhancement appointment at the INGART Beauty salon." },
  },

  /* ============================ AESTHETIC TREATMENTS ============================ */
  {
    slug: "facial-treatments-budapest",
    huSlug: "arckezelesek-budapest",
    group: "aesthetics",
    navLabel: "Aesthetic treatments",
    serviceType: "Facial treatment",
    eyebrow: "Aesthetic treatments · Budapest, District VI",
    h1: "Facial treatments in Budapest – <em>high-tech skincare, made for you</em>",
    metaTitle: "Facial Treatments Budapest – Korean & Green Peel | INGART",
    metaDesc:
      "Premium facial treatments in Budapest, District VI: Korean microneedling facials, Green Peel herbal skin renewal and lash lift. Book online.",
    lead:
      "Korean microneedling technology, a 100% natural herbal peel and lash lift in one place. Our facial treatments in Budapest are always matched to the current condition of your skin and to your goals.",
    heroImage: "/images/salon-3.jpg",
    heroAlt: "Treatment room at the INGART Beauty salon in Budapest",
    facts: [
      { value: "4 types", label: "of Korean microneedling facial" },
      { value: "100%", label: "herbal Green Peel" },
      { value: "5.0 ★", label: "380+ guest reviews" },
    ],
    children: ["korean-microneedling-facial-budapest", "green-peel-budapest", "lash-lift-budapest", "brow-lamination-budapest"],
    childrenTitle: "Our treatments",
    body: `
<h2>Healthy skin is the most beautiful base</h2>
<p>With INGART Aesthetics treatments, the health and natural beauty of the skin come first. We do not promise miracles from a single session. We assess the condition of your skin and recommend the skin treatment that answers your concern: dryness, breakouts, pigmentation spots or loss of firmness.</p>
<p>The facials are carried out by <a href="/en/portfolio/niki/">Niki</a> and <a href="/en/portfolio/noemi/">Noémi</a>, with microneedling and peeling treatments, always tailored to the guest's needs.</p>

<h2>Which of our facial treatments in Budapest should you choose?</h2>
<ul>
  <li><strong>For dry, sensitive, irritated skin:</strong> Hydra Oasis Ritual, one of our <a href="/en/korean-microneedling-facial-budapest/">Korean microneedling facials</a>.</li>
  <li><strong>For oily, acne-prone skin:</strong> Clear Balance Therapy.</li>
  <li><strong>For pigmentation spots and uneven skin tone:</strong> Bright-Harmony Treatment or <a href="/en/green-peel-budapest/">Green Peel</a>.</li>
  <li><strong>For wrinkles and dull skin that has lost its tone:</strong> Age-Defy Therapy.</li>
  <li><strong>For more open-looking eyes without lash extensions:</strong> <a href="/en/lash-lift-budapest/">lash lift</a>.</li>
</ul>`,
    faq: [
      {
        q: "How do I know which facial treatment is right for me?",
        a: "Before the treatment we assess the condition of your skin and recommend the facial that fits your concern. We suggest a hydrating treatment for dry skin, a clarifying one for acne-prone skin, a brightening one for pigmentation spots and a firming one for skin that has lost its tone.",
      },
      {
        q: "Who carries out the facial treatments?",
        a: "The facial treatments are carried out by Niki and Noémi, with microneedling and peeling treatments tailored to the needs of your skin.",
      },
      {
        q: "Where can I find the prices of the facial treatments?",
        a: "You will find current prices and available appointments on our Fresha booking page, where you can also book your treatment straight away.",
      },
    ],
    related: ["permanent-makeup-budapest", "permanent-makeup-removal-budapest"],
    cta: { title: "Give <em>your skin</em> some time", text: "Book a facial treatment online, with instant confirmation." },
  },

  {
    slug: "korean-microneedling-facial-budapest",
    huSlug: "koreai-mikrotus-arckezeles-budapest",
    group: "aesthetics",
    parent: AEST,
    navLabel: "Korean microneedling facials",
    serviceType: "Korean microneedling facial",
    eyebrow: "Korean high-tech · Aesthetic treatments",
    h1: "Korean microneedling facial in Budapest – <em>four targeted treatments</em>",
    metaTitle: "Korean Microneedling Facial Budapest | INGART Aesthetics",
    metaDesc:
      "Korean microneedling facial in Budapest: hydrating, acne-calming, pigmentation-fading and anti-ageing high-tech treatments, tailored to you. Book online.",
    lead:
      "Four Korean high-tech treatments for four different skin concerns. What they share is microneedling technology, which we pair with active ingredients chosen for the condition of your skin. This is the Korean microneedling facial in Budapest at INGART.",
    heroImage: "/images/szolg-koreai-mikrotu.jpg",
    heroAlt: "Korean microneedling facial in progress at the INGART Beauty salon",
    facts: [
      { value: "4 treatments", label: "by skin concern" },
      { value: "Korean", label: "high-tech technology" },
      { value: "Niki and Noémi", label: "carry out the treatments" },
    ],
    menuTitle: "The four treatments",
    menu: [
      {
        name: "Hydra Oasis Ritual",
        text: "Intensive hydration and soothing with microneedling technology, hyaluronic acid and stem cell extracts. It helps to restore the skin's sense of comfort.",
        for: "For dry, sensitive, irritated skin",
      },
      {
        name: "Clear Balance Therapy",
        text: "Soothes and clarifies the skin with antibacterial active ingredients, and reduces inflammation.",
        for: "For oily, acne-prone skin, post-acne scars and enlarged pores",
      },
      {
        name: "Bright-Harmony Treatment",
        text: "Brightening serums and microneedling technology even out the skin tone and fade dark spots. The skin becomes fresher and more radiant.",
        for: "For pigmentation spots and uneven skin tone caused by sun damage",
      },
      {
        name: "Age-Defy Therapy",
        text: "Stimulates collagen production with peptide-rich active ingredients, and firms and smooths the skin.",
        for: "For wrinkles, fine lines and dull skin that has lost its tone",
      },
    ],
    body: `
<h2>What is a Korean microneedling facial?</h2>
<p>A premium skin rejuvenation treatment that stimulates collagen production. It is based on pairing microneedling technology with Korean high-tech active ingredients.</p>

<h2>How does it work?</h2>
<ul>
  <li>During the treatment, very fine, sterile microneedles create tiny channels in the skin.</li>
  <li>These micro-punctures set off the body's self-healing processes and activate collagen and elastin production.</li>
  <li>The skin becomes firmer, more elastic and more full of life.</li>
  <li>Through the “gateways” opened by the microneedles, the concentrated Korean skincare ingredients (peptides, plant stem cells, vitamins, hyaluronic acid) reach deep into the skin.</li>
</ul>

<h2>Which concerns is it good for?</h2>
<ul>
  <li>Fading fine wrinkles</li>
  <li>Firming the skin and improving elasticity</li>
  <li>Reducing pore size</li>
  <li>Treating pigmentation spots and sun damage</li>
  <li>Softening scars (acne, surgical, stretch marks)</li>
  <li>Reviving dull, tired skin</li>
</ul>

<h2>How do we choose a treatment?</h2>
<p>Before the treatment we look at the condition of your skin and talk about what bothers you most. If you have several concerns, we set an order: first we restore the skin's comfort and balance, and then tone and firmness can follow.</p>
<p>If you are looking for a stronger, peeling solution to renew your skin, take a look at the <a href="/en/green-peel-budapest/">Green Peel</a> herbal treatment too.</p>`,
    faq: [
      {
        q: "Which Korean microneedling facial should I choose?",
        a: "Hydra Oasis Ritual is recommended for dry, sensitive skin, Clear Balance Therapy for oily and acne-prone skin, Bright-Harmony Treatment for pigmentation spots, and Age-Defy Therapy for wrinkles and skin that has lost its tone. Before the treatment we assess your skin and help you decide.",
      },
      {
        q: "Who carries out the microneedling treatments?",
        a: "Our microneedling treatments in Budapest are carried out by Niki and Noémi, always tailored to the guest's needs.",
      },
      {
        q: "Where can I find prices and available appointments?",
        a: "Current prices and appointments are shown on our Fresha booking page, in the Korean high-tech microneedling treatments category.",
      },
    ],
    related: ["green-peel-budapest", "lash-lift-budapest", "facial-treatments-budapest"],
    cta: { title: "Let us start by <em>assessing your skin</em>", text: "Book a Korean microneedling facial online." },
  },

  {
    slug: "green-peel-budapest",
    huSlug: "green-peel-budapest",
    group: "aesthetics",
    parent: AEST,
    navLabel: "Green Peel",
    serviceType: "Green Peel herbal peel",
    eyebrow: "Green Peel · Aesthetic treatments",
    h1: "Green Peel in Budapest – <em>herbal skin renewal</em>",
    metaTitle: "Green Peel Budapest – Herbal Skin Renewal | INGART Beauty",
    metaDesc:
      "Green Peel in Budapest: 100% natural herbal blend with no acids. Fresh and Energy treatments for breakouts, pigmentation spots and dull skin. Book online.",
    lead:
      "Green Peel refreshes the skin with a natural blend of herbs, stimulates cell renewal and brings back radiance. It contains no acids or chemical ingredients. You can book Green Peel in Budapest at the INGART Beauty salon.",
    heroImage: "/images/szolg-green-peel.jpg",
    heroAlt: "Green Peel herbal mask being applied at the INGART Beauty salon",
    facts: [
      { value: "100%", label: "natural herbs" },
      { value: "0", label: "acids or chemical ingredients" },
      { value: "2 treatments", label: "Fresh and Energy" },
    ],
    menuTitle: "Our Green Peel treatments",
    menu: [
      {
        name: "Green Peel Fresh",
        text: "Gentle yet visibly effective skin renewal. It refreshes the skin with a natural blend of herbs, stimulates cell renewal and brings back radiance.",
        for: "For dull, tired skin and for maintenance after an Energy course",
      },
      {
        name: "Green Peel Energy",
        text: "An intensive herbal peel that sets cell renewal in motion and boosts circulation. It leaves the skin fresh, firm and radiant.",
        for: "For blemishes, scars, pigmentation spots and breakouts",
      },
    ],
    body: `
<h2>What is Green Peel?</h2>
<p>Green Peel is a herbal peeling treatment. Its effect comes not from acids but from a 100% natural blend of herbs that stimulates the skin's own renewal processes. That is why it can also be a good choice for anyone who would rather avoid an acid peel.</p>

<h2>Green Peel in Budapest: Fresh or Energy?</h2>
<p>The two treatments differ in strength and purpose. <strong>Energy</strong> is the more intensive one: we recommend it if you would like to improve a specific blemish, scar, pigmentation spot or breakout-prone skin. <strong>Fresh</strong> is a gentler refresh that brightens dull skin on its own and is a good “catch-up” treatment after an Energy course, to keep the skin looking radiant and healthy.</p>

<h2>What result can you expect?</h2>
<p>After the treatment the skin is fresher, firmer and more even. We put together the exact treatment plan based on the condition of your skin, and before the herbal peel we explain what to expect over the following days.</p>
<p>If, rather than a peel, you are looking for a treatment built on delivering active ingredients into the skin, take a look at our <a href="/en/korean-microneedling-facial-budapest/">Korean microneedling facials</a>.</p>`,
    faq: [
      {
        q: "What is the difference between Green Peel Fresh and Energy?",
        a: "Energy is a more intensive, cell-renewing treatment for blemishes, scars, pigmentation spots and breakouts. Fresh is a gentler refresh, recommended for dull skin and for maintenance after an Energy course.",
      },
      {
        q: "Does Green Peel contain acids?",
        a: "No. Green Peel works with a 100% natural blend of herbs, with no acids or chemical ingredients.",
      },
      {
        q: "Where can I book a Green Peel treatment in Budapest?",
        a: "At the INGART Beauty salon, at Rózsa utca 64. in District VI. You can book your appointment on our Fresha booking page, where you will also see current prices.",
      },
    ],
    related: ["korean-microneedling-facial-budapest", "lash-lift-budapest", "facial-treatments-budapest"],
    cta: { title: "Radiant skin, <em>the natural way</em>", text: "Book a Green Peel treatment online." },
  },

  {
    slug: "lash-lift-budapest",
    huSlug: "szempilla-lifting-budapest",
    group: "aesthetics",
    parent: AEST,
    navLabel: "Lash lift",
    serviceType: "Lash lift",
    eyebrow: "Lash lift · Korean lash lift",
    h1: "Lash lift in Budapest – <em>curled lashes without extensions</em>",
    metaTitle: "Lash Lift Budapest – Korean Lash Lift & Tint | INGART",
    metaDesc:
      "Lash lift in Budapest: we lift and shape your own lashes, and the effect lasts 4–6 weeks. Korean lash lift, brow lamination and combo. Book online.",
    lead:
      "A lash lift in Budapest at INGART lifts and shapes your own lashes, so your eyes look more open and fresher. It is an especially good choice for straight or downward-pointing lashes, because it gives a striking curl without lash extensions.",
    heroImage: "/images/gallery/lifting-03.jpg",
    heroAlt: "Lifted, curled lashes after a lash lift",
    facts: [
      { value: "4–6 weeks", label: "lasting result" },
      { value: "3 treatments", label: "for lashes, combo included" },
      { value: "0", label: "lash extensions" },
    ],
    menuTitle: "Lash lift treatments",
    menu: [
      {
        name: "Korean Lash Lift",
        text: "More than a traditional lash lift. The special technique lifts right from the roots of the lashes, giving a more striking, longer-lasting curl. Nourishing and strengthening active ingredients help the lashes keep their flexibility.",
        for: "Effect lasts 5–6 weeks",
      },
      {
        name: "Lash Lifting",
        text: "Gently lifts the curl of your own lashes, so they look longer and more open even without mascara. A lash tint is included in the price.",
        for: "Effect lasts about 4 weeks",
      },
      {
        name: "Brow and lash combo",
        text: "Lash lift and brow lamination in one appointment, with tinting and shaping. Groomed, defined eyes for weeks, even without makeup.",
        for: "The two treatments together",
      },
    ],
    body: `
<h2>Who do we recommend a lash lift in Budapest for?</h2>
<ul>
  <li>If your lashes are <strong>straight or point downwards</strong> and you would like more open-looking eyes.</li>
  <li>If you are tired of having to use mascara every morning.</li>
  <li>If you do not like lash extensions but would love a natural yet striking effect.</li>
</ul>

<h2>Korean lash lift or classic lift?</h2>
<p>The classic Lash Lifting lifts the curl of the lashes, and the price is for a lash lift and tint together. The Korean technique lifts right from the root, so the curl is more striking and lasts longer, while the nourishing active ingredients also support the flexibility of the lashes. If you are trying it for the first time, we will help you choose at the consultation.</p>

<h2>How long does the result last?</h2>
<p>The Korean lash lift keeps its shape for 5–6 weeks, the classic Lash Lifting for about 4 weeks. Meanwhile the lashes stay healthy, well cared for and naturally curled.</p>

<h2>Would you like your brows done too?</h2>
<p>A lash lift pairs well with brow lamination: in the combo treatment the two are done in one appointment. You can read about lamination and brow styling on the <a href="/en/brow-lamination-budapest/">brow lamination</a> page.</p>`,
    faq: [
      {
        q: "How long does a lash lift last?",
        a: "The Korean lash lift keeps its shape for 5–6 weeks, the classic Lash Lifting for about 4 weeks.",
      },
      {
        q: "Who is a lash lift recommended for?",
        a: "For those whose lashes are straight or point downwards and who would like more open-looking eyes without lash extensions. It is also a good choice for anyone who would rather not use mascara every day.",
      },
      {
        q: "Is a lash tint included in the price?",
        a: "The price of the Lash Lifting treatment includes a lash tint, so the lashes are darker and more striking even without makeup.",
      },
      {
        q: "What is the difference between the Korean and the classic lash lift?",
        a: "The Korean technique lifts right from the roots of the lashes, so it gives a more striking, longer-lasting curl, and it works with nourishing, strengthening active ingredients.",
      },
    ],
    related: ["brow-lamination-budapest", "lash-line-enhancement-budapest", "powder-brows-budapest"],
    cta: { title: "Wake up <em>with your eyes done</em>", text: "Book a lash lift or combo treatment online." },
  },

  {
    slug: "brow-lamination-budapest",
    huSlug: "szemoldoklaminalas-budapest",
    group: "aesthetics",
    parent: AEST,
    navLabel: "Brow lamination",
    serviceType: "Brow lamination and brow styling",
    eyebrow: "Brow lamination · Brow styling",
    h1: "Brow lamination in Budapest – <em>groomed brows without a tattoo</em>",
    metaTitle: "Brow Lamination Budapest – Brow Styling & Tint | INGART",
    metaDesc:
      "Brow lamination and brow styling in Budapest, District VI: lastingly groomed, fuller-looking brows with lamination, tint and shaping. Book online.",
    lead:
      "Brow lamination in Budapest at INGART: lamination sets the brow hairs in place for the longer term, while tinting and precise shaping add character. It is a good choice if you would like groomed, defined brows but have not yet decided on permanent makeup.",
    heroImage: "/images/gallery/lifting-06.jpg",
    heroAlt: "Groomed, shaped eyebrows and lifted lashes",
    facts: [
      { value: "2 treatments", label: "on their own or as a combo" },
      { value: "Tinting", label: "and precise shaping" },
      { value: "0", label: "tattooing" },
    ],
    menuTitle: "Brow treatments",
    menu: [
      {
        name: "Brow lamination and styling",
        text: "Lastingly groomed, fuller-looking brows with lamination, tinting and precise shaping, matched to the character of your face.",
        for: "If you have not yet decided on permanent makeup",
      },
      {
        name: "Brow and lash combo",
        text: "Lash lift and brow lamination in one appointment, with tinting and shaping. Groomed, defined eyes for weeks, even without makeup.",
        for: "The two treatments together",
      },
    ],
    body: `
<h2>What is brow lamination?</h2>
<p>Eyebrow lamination sets your own brow hairs in the desired direction, so the brows look fuller, more shapely and better groomed. The brow tint deepens the colour, and the shaping matches the arch to the character of your face.</p>

<h2>Who do we recommend it for?</h2>
<ul>
  <li>If you have enough brow hairs, but they are <strong>unruly or point downwards</strong>.</li>
  <li>If you would like to try a more defined shape before deciding on <a href="/en/powder-brows-budapest/">powder brows</a>.</li>
  <li>If you would rather not fuss with brow gel and pencil in the mornings.</li>
</ul>

<h2>Lamination or tattoo?</h2>
<p>Lamination works with the hairs you already have, so it gives a beautiful result when there is something to build on. If your brows are sparse, patchy or asymmetrical, a powder brows tattoo is the longer-lasting solution. If you are unsure, at the consultation we will look at which one suits you.</p>

<h2>Together with your lashes</h2>
<p>In the combo treatment, a <a href="/en/lash-lift-budapest/">lash lift</a> is done alongside the lamination, in one appointment. This way the brows and the lashes together give groomed, open-looking eyes.</p>`,
    faq: [
      {
        q: "Who is brow lamination recommended for?",
        a: "For those who have enough brow hairs, but unruly ones, and who would like lastingly shapely, fuller-looking brows without a tattoo.",
      },
      {
        q: "What is the difference between brow lamination and an eyebrow tattoo?",
        a: "Lamination sets, tints and shapes your own hairs. An eyebrow tattoo fills in the missing areas with pigment, so for sparse or patchy brows it is the one that gives a longer-lasting result.",
      },
      {
        q: "Can I have lamination together with a lash lift?",
        a: "Yes. In the Brow and lash combo treatment the two are done in one appointment, with tinting and shaping.",
      },
      {
        q: "Where can I find prices and available appointments?",
        a: "You will see current prices and available appointments on our Fresha booking page, where you can also book.",
      },
    ],
    related: ["lash-lift-budapest", "powder-brows-budapest", "green-peel-budapest"],
    cta: { title: "Groomed brows <em>every morning</em>", text: "Book brow lamination or a combo treatment online." },
  },

  /* ============================ LASER ============================ */
  {
    slug: "permanent-makeup-removal-budapest",
    huSlug: "sminktetovalas-eltavolitas-budapest",
    group: "laser",
    navLabel: "PMU removal",
    serviceType: "Permanent makeup removal (laser and enzyme)",
    eyebrow: "PMU removal · Budapest, District VI",
    priceFromHuf: 25000,
    h1: "Permanent makeup removal in Budapest – <em>without the pigments of the past</em>",
    metaTitle: "Permanent Makeup Removal Budapest – Laser & Enzyme | INGART",
    metaDesc:
      "Permanent makeup removal in Budapest with laser and enzyme methods. Fading and correcting old, discoloured brow, lip and eyelid tattoos. Book online.",
    lead:
      "Old, discoloured or overly strong permanent makeup? We create a clean base so that the new shape and colour sit in harmony with your face. For permanent makeup removal in Budapest we work with both laser and enzyme methods.",
    heroImage: "/images/gallery/eltavolitas-fokep.jpg",
    heroAlt: "Laser permanent makeup removal on eyebrows: before and immediately after the treatment",
    facts: [
      { value: "25,000 HUF", label: "laser or enzyme" },
      { value: "Individual", label: "number of sessions" },
      { value: "By photo", label: "assessment in advance" },
    ],
    aside: {
      title: "Removal",
      rows: [
        ["Method", "Laser (incl. carbon), enzyme"],
        ["Area", "Brows, lips, eyelids"],
        ["Number of sessions", "individual"],
        ["Price", "25,000 HUF"],
      ],
      note: "Before booking, send us a clear photo of the tattoo so that we can recommend the right method.",
    },
    menuTitle: "Two methods, one goal",
    menu: [
      {
        name: "Laser tattoo removal",
        text: "We break down the pigments with targeted laser technology, while the surrounding skin and the hair follicles are not damaged. The fading is already visible after the first session, but the final result takes several treatments.",
        for: "For dark, greyish, discoloured pigments",
      },
      {
        name: "Enzyme tattoo removal",
        text: "We introduce a special enzyme solution into the skin, which loosens the pigment and helps it leave gradually. A gentle procedure that also supports the skin's regeneration.",
        for: "For yellowish, greenish and light pigments that the laser can no longer treat",
      },
    ],
    body: `
<h2>When is permanent makeup removal needed?</h2>
<ul>
  <li>If your old permanent makeup has <strong>discoloured</strong>: it has turned greyish, bluish or reddish.</li>
  <li>If the shape is <strong>too strong, too dark or asymmetrical</strong> and no longer suits you.</li>
  <li>If you would like new permanent makeup, but the old pigment would distort the new colour.</li>
</ul>
<p>Many people would like an immediate cover-up, but this rarely gives a beautiful result. A new colour tattooed over old pigment distorts over time. On a clean base, however, your new <a href="/en/permanent-makeup-budapest/">permanent makeup</a> will look natural and stay attractive in the long term.</p>

<h2>Laser tattoo removal for eyebrows, lips and eyelids</h2>
<p>During the treatments we pay particular attention to keeping the skin intact and preserving the natural colour of the hairs. Our aim is not only to remove the pigment gradually but also to treat the skin as gently as possible.</p>
<p>We place great emphasis on the right technology, precise settings and the individual characteristics of the skin.</p>
<p>Carbon treatment is part of laser removal. It cannot be booked separately: we decide on the spot, once we have seen the tattoo in person, exactly which laser procedure is needed.</p>
<p>You can also see the results of our work in the before-and-after photos of our own guests.</p>

<h2>Laser or enzyme PMU removal?</h2>
<p>The two methods work well on different pigments. The laser breaks down darker pigments effectively. We choose the enzyme procedure when the pigment is yellowish, greenish or so light that the laser can no longer treat it properly. For the best result we often combine the two, which makes the fading more effective and easier to control.</p>

<h2>How many sessions are needed?</h2>
<p>The number of sessions is always individual. It depends on the type, colour and depth of the tattoo, and on how your skin reacts. That is why we ask for a photo in advance: it lets us give you a realistic picture of what to expect before you even book.</p>
`,
    faq: [
      {
        q: "How many sessions does permanent makeup removal take?",
        a: "The number of sessions is individual and depends on the type, colour and depth of the tattoo and on how the skin reacts. The fading is already visible after the first session, but the final result takes several treatments.",
      },
      {
        q: "Should I choose laser or enzyme removal?",
        a: "The laser works well on darker pigments. We recommend enzyme removal for yellowish, greenish or very light pigments that the laser can no longer treat. We often combine the two methods.",
      },
      {
        q: "Are the brow hairs damaged by laser removal?",
        a: "The laser breaks down the pigments in a targeted way; the surrounding skin and the hair follicles are not damaged.",
      },
      {
        q: "Do you also remove permanent makeup done elsewhere?",
        a: "Yes. Send us a clear photo of the tattoo and we will tell you which method we recommend, and whether new permanent makeup can be done afterwards.",
      },
    ],
    related: ["powder-brows-budapest", "lip-blush-budapest", "permanent-makeup-budapest"],
    cta: { title: "Let us start <em>with a clean slate</em>", text: "Send us a photo of your old tattoo, or book a removal appointment online." },
  },

  {
    slug: "pmu-training-budapest",
    huSlug: "ingart-academy",
    group: "academy",
    navLabel: "INGART Academy",
    serviceType: "Advanced PMU training",
    eyebrow: "Training · INGART Academy",
    h1: "INGART Academy – <em>advanced PMU training in Budapest</em>",
    metaTitle: "PMU Training Budapest – INGART Academy Masterclasses",
    metaDesc:
      "PMU training in Budapest with master artist Inga Szologhjan: Fluffy Brows, Golden Eyeshadow and Shik Lips masterclass in private groups of 2–3. Email us.",
    lead:
      "PMU training in Budapest for practising permanent makeup artists who want to take their technique to a higher level. The courses are taught by Inga Szologhjan, a multi-award-winning master PMU artist.",
    heroImage: "/images/gallery/oktatas-11.jpg",
    heroAlt: "INGART Academy – Inga Szologhjan teaching a PMU masterclass",
    facts: [
      { value: "1 day", label: "per module" },
      { value: "2–3 people", label: "private group" },
      { value: "Monthly", label: "start dates" },
    ],
    aside: {
      title: "How to apply",
      rows: [
        ["For", "Practising PMU artists"],
        ["Duration", "1 day / module"],
        ["Group", "2–3 people"],
        ["Model", "brought by the participant"],
      ],
      note: "Email us for current dates and the course fee.",
      mailto: true,
    },
    menuTitle: "Available modules",
    menu: [
      { name: "Fluffy Brows Masterclass", text: "The powder brow technique, from design to the healed result.", for: "1-day module" },
      { name: "Golden Eyeshadow Masterclass", text: "Brown, graduated eyeshadow tattoo with a soft, elegant, everyday effect.", for: "1-day module" },
      { name: "Shik Lips Masterclass", text: "Natural lip blush: shape correction, colour selection, watercolour technique.", for: "1-day module" },
    ],
    body: `
<h2>Who is the PMU training for?</h2>
<p>At present we only offer advanced training, for practising permanent makeup artists. We recommend it to those who would like to refine their technique and develop in line with the latest trends.</p>

<h2>How does a PMU masterclass work?</h2>
<p>Every module lasts one day. The day starts with a live demonstration in which you can follow the technique step by step; after that you practise on a model, with direct feedback. The practice model is provided by the participant.</p>
<p>Each permanent makeup course runs in a mini, private group of 2–3 people. This means everyone gets attention, and the day is shaped around your level and your questions.</p>

<h2>Who teaches?</h2>
<p><a href="/en/portfolio/inga-szologhjan/">Inga Szologhjan</a> is an International Permanent Makeup Master, trainer, international competition judge and speaker. She stands for precision, a natural effect and premium quality in all her work, and has trained more than 100 students so far.</p>

<h2>Dates and how to apply</h2>
<p>The courses start continuously, on a monthly basis, and we update the current dates regularly. If you have a question or would like to apply, send us an email.</p>`,
    faq: [
      {
        q: "Do you run PMU training for beginners too?",
        a: "At present we only offer advanced training, for practising permanent makeup artists.",
      },
      {
        q: "How large are the training groups?",
        a: "The courses run in mini, private groups of 2–3 people, so that everyone gets attention.",
      },
      {
        q: "Do I need to bring a model to the course?",
        a: "Yes, you need to bring the practice model yourself. Every module includes a live demonstration, after which you practise on a model.",
      },
      {
        q: "How can I apply for INGART Academy courses?",
        a: "Email us at ingart.beauty@gmail.com. The courses start on a monthly basis, and we send the current dates by email.",
      },
    ],
    related: ["powder-brows-budapest", "permanent-eyeliner-budapest", "lip-blush-budapest"],
    cta: { title: "Take <em>your technique</em> to a higher level", text: "Write to us and we will send you the dates of the next masterclass.", mailto: true },
  },
];

// Breadcrumbs for every page
for (const s of services) {
  s.crumbs = [...(s.parent ? [s.parent] : []), { label: s.navLabel, url: `/en/${s.slug}/` }];
}

module.exports = services;
