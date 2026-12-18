/* ==========================================================
   EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
   Save it, refresh the page, and the site updates.
   Keep the quotes "" and commas , exactly as they are.
   ========================================================== */
window.SITE = {

  /* Small pill at the top of the hero */
  availability: "Open to opportunities · Sri Lanka",

  /* Sentence about your A/L results inside the About section.
     When results are out, change it, e.g.
     "I recently completed my GCE Advanced Level examination with 3 A passes." */
  alNote: "I'm currently awaiting my GCE Advanced Level results.",

  /* ---------- EDUCATION ----------
     status shows as a small badge on the right.
     When your A/L results are out, change the status of the first item,
     e.g.  status: "Results: 3A"   (or "Completed")                      */
  education: [
    {
      year: "2026",
      title: "GCE Advanced Level — Physical Science",
      detail: "Combined Mathematics, Physics, ICT · Royal College Polonnaruwa",
      status: "Results awaited"
    },
    {
      year: "2025",
      title: "GIT — General Information Technology Examination",
      detail: "Royal College Polonnaruwa",
      status: "Completed"
    },
    {
      year: "2023",
      title: "GCE Ordinary Level",
      detail: "Royal College Polonnaruwa",
      status: "Completed"
    }
  ],

  /* ---------- PROJECT CATEGORIES (the filter buttons) ---------- */
  categories: [
    { id: "tech", label: "Tech" },
    { id: "creative", label: "Creative" }
  ],

  /* ---------- PROJECTS ----------
     To add a project, copy one block below (from { to },) and paste it.
     category : must match an id from the categories above
     tags     : small labels shown on the card
     link     : optional. Delete the whole line if you have no link yet.
     Newest/most important first.                                        */
  projects: [
    {
      title: "Corebit Solutions",
      description: "Computer repair, maintenance, upgrades and technical services.",
      category: "tech",
      tags: ["IT Services", "Hardware"]
      // , link: { url: "https://example.com", label: "Visit" }
    },
    {
      title: "Personal Gaming Platform",
      description: "A planned Sri Lankan browser gaming platform. Currently in planning and early concept stage.",
      category: "tech",
      tags: ["Web Development", "Gaming", "In planning"]
    },
    {
      title: "LS Editz",
      description: "My content creation and creative editing identity: cinematic edits, design and visual storytelling.",
      category: "creative",
      tags: ["Content Creation", "Design"]
    },
    {
      title: "LS SITE",
      description: "A tech channel with tutorials, software reviews and educational videos, produced end to end since 2020.",
      category: "creative",
      tags: ["Video", "Education", "Tech"]
    }
  ]
};
