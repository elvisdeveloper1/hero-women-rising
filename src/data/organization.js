export const organization = {
  name: "HERO WOMEN RISING RWANDA",
  shortName: "HWR-RW",
  tagline: "Rise with her. Change everything.",
  type: "Non-profit, women-led and women-focused organization",
  established: "12th March 2025",
  location: "Kigali, Rwanda",
  phone: "+250 785 255 620",
  phoneHref: "+250785255620",
  email: "neema@herowomenrising.org",
  founder: "Neema Namadamu",
  founderStatement: "I am one of the women I serve.",
  vision:
    "Our vision is that women are empowered with the insight and capacity to contribute to society according to their own inspiration.",
  mission:
    "To enable and empower our beneficiaries through education, vocational training, mentoring, and various forms of support, such as mobility and accessibility devices for women with disabilities (WWDs).",
  intention:
    "Our intention is that women are empowered with the insight and capacity to contribute to society according to their own inspiration.",
  intro:
    "HERO WOMEN RISING RWANDA (HWR-RW) is a women-led, women-focused non-profit organization established on 12th March 2025 in Kigali, Rwanda. We work to improve the conditions in which women, adolescent girls and women with disabilities live through education, vocational training, mentoring and support that includes mobility and accessibility devices.",
  legal:
    "HWR-RW is governed by its constitution and by Law n° 058/2024 of 20/06/2024 governing non-governmental organisations in Rwanda.",
  governance: "The organization was established by nine board members, women and men.",
  objective:
    "Hero Women Rising Rwanda aims to improve the conditions in which women, adolescent girls and women with disabilities in our society live.",
  founderQuote:
    "I have a disability, but I am not disabled. Maybe I struggle more to get around and do everyday things than people without a physical problem, but no one is without a struggle of some sort. Because of my disability, no one ever even considered marrying me to clean and cook, work the plantation and have their babies. I escaped that cycle of life for girls in my country thanks to it. Cursed you say? Blessed, I say!",
  founderBio: [
    "Neema Namadamu is a woman who stubbornly refuses to be a victim.",
    "A remarkable human described as having the resilience of a warrior and the natural beauty of a wildflower.",
    "Ever since she was born, she started making noise as a good troublemaker, using her voice to speak for the voiceless.",
    "Her disability did not kill her dreams. On the contrary, it fueled them.",
  ],
  founderStory: [
    "Born in a remote region of eastern Democratic Republic of Congo, an environment violently oppressive to women, Neema was stricken with polio at the age of two.",
    "In theory, this was life-ending for her in a place where a girl's vocation is to be married and where a child with a disability or deformity was considered a curse from God.",
  ],
  founderRecognition:
    "The BBC named her among the 100 Most Inspiring and Influential Women in the World for 2023.",
  founderClosing: "Thank you, Neema, for being a Powerful Wildflower!",
  values: [
    {
      title: "Women-led and women-focused",
      description:
        "Place women, adolescent girls and women with disabilities at the centre of HWR-RW's programs, governance and decisions.",
    },
    {
      title: "Dignity and inclusion",
      description:
        "Improve the conditions in which women and girls live, removing barriers rather than treating people as passive recipients.",
    },
    {
      title: "Education and opportunity",
      description:
        "Advance education, vocational training and mentoring so every beneficiary can contribute to society according to their own inspiration.",
    },
    {
      title: "Community partnership",
      description:
        "Work with families, local leaders and the community to build trust, participation and lasting change.",
    },
    {
      title: "Practical support",
      description:
        "Provide mobility and accessibility devices alongside training and mentoring so women with disabilities can participate fully.",
    },
  ],
  facts: [
    { label: "Established", value: "12th March 2025" },
    { label: "Location", value: "Kigali, Rwanda" },
    { label: "Organization type", value: "Non-profit, women-led and women-focused" },
    { label: "Founder", value: "Neema Namadamu" },
    { label: "Governance", value: "Nine board members, women and men" },
    { label: "Legal basis", value: "Law n° 058/2024 of 20/06/2024" },
  ],
};

export const contact = {
  organization: organization.name,
  location: organization.location,
  phone: organization.phone,
  phoneHref: `tel:${organization.phoneHref}`,
  email: organization.email,
  emailHref: `mailto:${organization.email}`,
};
