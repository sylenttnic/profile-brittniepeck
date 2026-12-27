/**
 * All site content lives in this file.
 *
 * - Every value still to be filled in contains "TODO".
 * - Links set to "" are hidden.
 * - Set a section's `enabled` to false to remove it from the page.
 * - Lists (paragraphs, milestones, capabilities) can be any length.
 * - Colors are in app/theme.css; fonts are in app/fonts.ts.
 */
export const site = {
  name: "TODO Full Name",

  // Browser tab, search results and link previews
  seo: {
    title: "TODO Full Name | Professional Title",
    description: "TODO One-sentence summary for search results.",
  },

  hero: {
    headline: "TODO Headline goes here.",
    contactLabel: "Get in Touch",
    resumeLabel: "View Resume",
    // Full URL, or a file in /public such as "/resume.pdf"
    resumeUrl: "#TODO",
    scrollHint: "Scroll to learn more",
  },

  biography: {
    enabled: true,
    heading: "TODO About Heading",
    paragraphs: [
      "TODO First biography paragraph. Background and foundation: what the work is built on, and the experience behind it. Two to four sentences fit this space well.",
      "TODO Second biography paragraph. Current focus and strengths: what this person does now and the difference it makes. Two to four sentences fit this space well.",
    ],
    // Portrait photo in /public; it is cropped to 4:5 on desktop and square on phones
    photo: "/images/profile-placeholder.svg",
    photoAlt: "TODO Photo description",
  },

  journey: {
    enabled: true,
    heading: "TODO Timeline Heading",
    milestones: [
      {
        label: "TODO Stage 1",
        title: "TODO Milestone title",
        description: "TODO Describe where the career started and what it taught. Two or three sentences.",
      },
      {
        label: "TODO Stage 2",
        title: "TODO Milestone title",
        description: "TODO Describe how the role grew or changed. Two or three sentences.",
      },
      {
        label: "TODO Stage 3",
        title: "TODO Milestone title",
        description: "TODO Describe the current role and direction. Two or three sentences.",
      },
    ],
  },

  capabilities: {
    enabled: true,
    heading: "TODO Capabilities Heading",
    items: [
      { title: "TODO Capability 1", description: "TODO Describe this strength in one or two sentences." },
      { title: "TODO Capability 2", description: "TODO Describe this strength in one or two sentences." },
      { title: "TODO Capability 3", description: "TODO Describe this strength in one or two sentences." },
      { title: "TODO Capability 4", description: "TODO Describe this strength in one or two sentences." },
      { title: "TODO Capability 5", description: "TODO Describe this strength in one or two sentences." },
    ],
  },

  contact: {
    heading: "Let's Connect",
    email: "TODO@example.com",
    linkedinUrl: "#TODO",
  },
};
