// What TESC and its member organizations did in 2025.
// A member organization's results open under its logo on the Member Organizations page
// (src/pages/Organizations/). TESC's own results are on the homepage, under the mission statement.
// The teams' own write-ups, cut down to:
//   org       the organization's acronym, spelled as `OrgAcronym` in organizations.ts. It ties the results
//             to the organization's logo (a test fails if no organization has that acronym)
//   team      only when the results are one team's and not the whole organization's: that team's name
//             ("IEEE Supercomputing"). The organization's own name is already shown next to its logo
//   does      one sentence with no subject: what the organization does ("Builds solar-powered cars.")
//   headline  the team's biggest win, set large. Keep it short and concrete; a number only if it is the point
//   more      up to three more wins, one short sentence each. They are shown as one paragraph
//             (numbers in these are made bold on the page automatically)
// The biggest wins come first.

import type { RichText } from "./richText";

export type ClubWins = {
  org: string;
  team?: string;
  does: string;
  headline: string;
  more: string[];
};

/** TESC's own results in 2025, as one sentence for the homepage. The bold words are the figures. */
export const TESC_IN_2025: RichText = [
  { text: "In 2025 TESC brought " },
  { text: "1,000+ students", bold: true },
  { text: " to the DECaF career fair, put " },
  { text: "40+ engineering and STEM organizations", bold: true },
  { text: " in one place at Engineers on the Green, and connected students with employers and faculty across the Jacobs School of Engineering." },
];

export const WINS_2025: ClubWins[] = [
  {
    org: "IEEE",
    team: "IEEE Supercomputing",
    does: "Builds high-performance computing clusters and takes them to international student competitions.",
    headline: "No. 1 in the US at the ISC Student Cluster Competition, for the fifth year running.",
    more: [
      "Third in the world at the same competition.",
      "Six straight years representing UC San Diego at the International Supercomputing Conference.",
      "20+ undergrads designing and tuning the cluster.",
    ],
  },
  {
    org: "DBF",
    does: "Designs, builds and flies remote-controlled aircraft for the AIAA Design/Build/Fly competition.",
    headline: "Tied for the top design proposal score out of 175 teams worldwide.",
    more: [
      "The highest proposal score the team has ever gotten.",
      "Wrote its own design optimization tool to shape the aircraft.",
      "Flew several prototypes to test the design.",
    ],
  },
  {
    org: "HPS",
    does: "Builds a submarine powered only by the person inside it, for the International Submarine Races.",
    headline: "Won Best Design Outline against 15+ teams from around the world.",
    more: [
      "Designed and built new parts so the sub moves through the water more efficiently.",
      "60+ students across mechanical, electrical and systems engineering.",
    ],
  },
  {
    org: "Triton AI",
    does: "Builds self-driving vehicles and AI systems for international racing and robotics competitions.",
    headline: "One of only 10 teams in the world in the Indy Autonomous Challenge, where driverless race cars hit 166 mph.",
    more: [
      "About 500 hours mentoring middle school, high school and community college students.",
      "Built AI-AGE, a garden that uses machine learning to keep its plants growing well.",
      "Built an automated garden with students at Antelope Valley High School.",
    ],
  },
  {
    org: "YNDR",
    does: "Builds planetary exploration rovers for international robotics competitions.",
    headline: "Ranked 19th of 114 teams in international rover competitions.",
    more: [
      "75+ students on robotics, mechanical systems and autonomous navigation.",
      "Members turned rover work into research positions and engineering internships.",
    ],
  },
  {
    org: "TR",
    does: "Builds autonomous robots and runs robotics competitions for students from other universities.",
    headline: "Ran its own robotics competition, and 29 college teams showed up.",
    more: [
      "Reached 1,500+ people around San Diego with outreach and robot demos.",
      "50+ members building robot hardware and software.",
    ],
  },
  {
    org: "Triton Droids",
    does: "Builds full humanoid robots, from the mechanics and electronics to the AI that controls them.",
    headline: "Designed a whole humanoid robot in one quarter, then built its legs and first arms in two more.",
    more: [
      "Ran Robothon, a robotics hackathon with 200+ people.",
      "Grew to 73 members across mechanical, electrical, software and business.",
      "Raised $5,000+ to build the robot, which is starting to walk.",
    ],
  },
  {
    org: "WIC",
    does: "Supports women and underrepresented genders in computing with mentoring and career events.",
    headline: "Sent 8 members to the Grace Hopper Celebration on scholarships.",
    more: [
      "Grace Hopper is the world's largest conference for women in computing.",
      "80 mentors and 70+ students in the EDGE mentorship program.",
      "7 events with engineers and recruiters from sponsor companies.",
    ],
  },
  {
    org: "DS3",
    does: "Connects students with data science projects, research and industry.",
    headline: "420+ students came to its Student Career Day.",
    more: [
      "400+ applications for its quarterly data science projects.",
      "300+ active members.",
      "Weekly coding practice all year, plus workshops and industry panels.",
    ],
  },
  {
    org: "AIChE",
    does: "Runs projects, competition teams and career events for chemical engineering students.",
    headline: "Hosted the Chemical & Nano Career Fair, the biggest one on campus.",
    more: [
      "Started 3 new national competition teams.",
      "Launched 6 student-led sustainability projects.",
      "140+ students in its projects and leadership roles.",
    ],
  },
  {
    org: "Triton Racing",
    does: "Builds electric race cars for Formula Electric competitions.",
    headline: "Race car No. 2 is happening: the frame is done and the rest is in production.",
    more: [
      "Built and tuned the high-voltage power system and the low-voltage control boards.",
      "Machined the suspension, drivetrain and chassis parts, and started on the bodywork.",
      "Grew to 75 members.",
    ],
  },
  {
    org: "Triton BAJA",
    does: "Builds off-road vehicles for the SAE Baja competition.",
    headline: "Finished the team's first complete off-road vehicle.",
    more: [
      "It took more than 100 weekends of designing, building and testing.",
      "Members worked on the suspension, drivetrain, chassis and vehicle dynamics.",
    ],
  },
  {
    org: "TSC",
    does: "Builds solar-powered cars.",
    headline: "Three quarters of the way through building its newest solar car.",
    more: ["Signed 5 new corporate sponsors.", "50 members working on it."],
  },
  {
    org: "SASE",
    does: "Connects Asian scientists and engineers with industry and leadership opportunities.",
    headline: "Sat 65 students down to dinner with 20 industry professionals.",
    more: [
      "5 career and networking events, with 160 student visits.",
      "Guests from Google, Apple, Qualcomm, IBM, Pfizer, Illumina and Collins Aerospace.",
    ],
  },
  {
    org: "NSBE",
    does: "Works to grow the number of Black engineers who excel in school and at work.",
    headline: "Ran 6 career workshops and 5 study jams for Black engineering students.",
    more: ["Built community spaces for Black engineering students at UC San Diego.", "30 active members."],
  },
];
