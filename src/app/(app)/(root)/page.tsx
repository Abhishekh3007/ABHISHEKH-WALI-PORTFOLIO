import type { ProfilePage, WithContext } from "schema-dts";

import { SITE_INFO } from "@/config/site";
import { About } from "@/features/profile/components/editorial/about";
import { Activity } from "@/features/profile/components/editorial/activity";
import { Career } from "@/features/profile/components/editorial/career";
import { Contact } from "@/features/profile/components/editorial/contact";
import { Hero } from "@/features/profile/components/editorial/hero";
import { Milestones } from "@/features/profile/components/editorial/milestones";
import { Photography } from "@/features/profile/components/editorial/photography";
import { SelectedWork } from "@/features/profile/components/editorial/selected-work";
import { SOCIAL_LINKS } from "@/features/profile/data/social-links";
import { USER } from "@/features/profile/data/user";

export default function Page() {
  const schema: WithContext<ProfilePage> = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: USER.dateCreated,
    mainEntity: {
      "@type": "Person",
      name: USER.displayName,
      identifier: USER.username,
      image: new URL(USER.avatar, SITE_INFO.url).href,
      url: SITE_INFO.url,
      jobTitle: USER.jobTitle,
      sameAs: SOCIAL_LINKS.map((link) => link.href),
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <SelectedWork />
      <About />
      <Activity />
      <Career />
      <Photography />
      <Milestones />
      <Contact />
    </>
  );
}
