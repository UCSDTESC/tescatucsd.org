// What TESC and its member organizations did in 2025, shown in the homepage's "Accomplishments" section
// (src/pages/MainPage/HomeWins.tsx, /accomplishments). The teams' own write-ups, cut down to:
//   name      the short name shown in the list of teams
//   logo      a file in public/; if public/home/logos-clean/ has a WebP copy with the same base name, that is used
//   does      one sentence: what the team does (it follows the name, so it starts with a verb)
//   headline  the team's biggest win, set large. Keep it short and concrete; a number only if it is the point
//   pop       the few words of the headline that get the gold marker highlight. Copy them exactly from the
//             headline (same capitals and punctuation), or the highlight does not show
//   more      up to three more wins, one short sentence each
//             (numbers in these are made bold on the page automatically)
//   dark      true if the logo is white, so its sticker is blue
// The list is in this order on the page: the biggest wins first.

export type ClubWins = {
  id: string;
  name: string;
  logo: string;
  does: string;
  headline: string;
  pop: string; // the part of the headline to highlight; must be copied exactly from it
  more: string[];
  dark?: boolean; // a white logo: its sticker is blue
};

export const WINS_2025: ClubWins[] = [
  {
    id: "IEEE",
    name: "IEEE Supercomputing",
    logo: "council-member-logos/IEEE.png",
    does: "builds high-performance computing clusters and takes them to international student competitions.",
    headline: "No. 1 in the US at the ISC Student Cluster Competition, for the fifth year running.",
    pop: "No. 1 in the US",
    more: [
      "Third in the world at the same competition.",
      "Six straight years representing UC San Diego at the International Supercomputing Conference.",
      "20+ undergrads designing and tuning the cluster.",
    ],
  },
  {
    id: "DBF",
    name: "Design/Build/Fly",
    logo: "council-member-logos/DBF.png",
    does: "designs, builds and flies remote-controlled aircraft for the AIAA Design/Build/Fly competition.",
    headline: "Tied for the top design proposal score out of 175 teams worldwide.",
    pop: "top design proposal score",
    more: [
      "The highest proposal score the team has ever gotten.",
      "Wrote its own design optimization tool to shape the aircraft.",
      "Flew several prototypes to test the design.",
    ],
  },
  {
    id: "HPS",
    name: "Human Powered Submarine",
    logo: "council-member-logos/HPS.jpeg",
    does: "builds a submarine powered only by the person inside it, for the International Submarine Races.",
    headline: "Won Best Design Outline against 15+ teams from around the world.",
    pop: "Best Design Outline",
    more: [
      "Designed and built new parts so the sub moves through the water more efficiently.",
      "60+ students across mechanical, electrical and systems engineering.",
    ],
  },
  {
    id: "TritonAI",
    name: "Triton AI",
    logo: "council-member-logos/Triton-AI.jpeg",
    does: "builds self-driving vehicles and AI systems for international racing and robotics competitions.",
    headline: "One of only 10 teams in the world in the Indy Autonomous Challenge, where driverless race cars hit 166 mph.",
    pop: "only 10 teams in the world",
    more: [
      "About 500 hours mentoring middle school, high school and community college students.",
      "Built AI-AGE, a garden that uses machine learning to keep its plants growing well.",
      "Built an automated garden with students at Antelope Valley High School.",
    ],
  },
  {
    id: "YonderDynamics",
    name: "Yonder Dynamics",
    logo: "council-member-logos/YNDR.jpeg",
    does: "builds planetary exploration rovers for international robotics competitions.",
    headline: "Ranked 19th of 114 teams in international rover competitions.",
    pop: "19th of 114 teams",
    more: [
      "75+ students on robotics, mechanical systems and autonomous navigation.",
      "Members turned rover work into research positions and engineering internships.",
    ],
  },
  {
    id: "TritonRobotics",
    name: "Triton Robotics",
    logo: "council-member-logos/TR.png",
    does: "builds autonomous robots and runs robotics competitions for students from other universities.",
    headline: "Ran its own robotics competition, and 29 college teams showed up.",
    pop: "29 college teams",
    more: [
      "Reached 1,500+ people around San Diego with outreach and robot demos.",
      "50+ members building robot hardware and software.",
    ],
  },
  {
    id: "TritonDroids",
    name: "Triton Droids",
    logo: "council-member-logos/Triton-Droids.jpeg",
    does: "builds full humanoid robots, from the mechanics and electronics to the AI that controls them.",
    headline: "Designed a whole humanoid robot in one quarter, then built its legs and first arms in two more.",
    pop: "a whole humanoid robot in one quarter",
    more: [
      "Ran Robothon, a robotics hackathon with 200+ people.",
      "Grew to 73 members across mechanical, electrical, software and business.",
      "Raised $5,000+ to build the robot, which is starting to walk.",
    ],
  },
  {
    id: "WIC",
    name: "Women in Computing",
    logo: "council-member-logos/WIC.jpeg",
    does: "supports women and underrepresented genders in computing with mentoring and career events.",
    headline: "Sent 8 members to the Grace Hopper Celebration on scholarships.",
    pop: "Grace Hopper Celebration",
    more: [
      "Grace Hopper is the world's largest conference for women in computing.",
      "80 mentors and 70+ students in the EDGE mentorship program.",
      "7 events with engineers and recruiters from sponsor companies.",
    ],
  },
  {
    id: "DS3",
    name: "DS3",
    logo: "council-member-logos/DS3.png",
    does: "connects students with data science projects, research and industry.",
    headline: "420+ students came to its Student Career Day.",
    pop: "420+ students",
    more: [
      "400+ applications for its quarterly data science projects.",
      "300+ active members.",
      "Weekly coding practice all year, plus workshops and industry panels.",
    ],
  },
  {
    id: "AIChE",
    name: "AIChE",
    logo: "council-member-logos/AIChE.jpeg",
    does: "runs projects, competition teams and career events for chemical engineering students.",
    headline: "Hosted the Chemical & Nano Career Fair, the biggest one on campus.",
    pop: "the biggest one on campus",
    more: [
      "Started 3 new national competition teams.",
      "Launched 6 student-led sustainability projects.",
      "140+ students in its projects and leadership roles.",
    ],
  },
  {
    id: "TritonRacing",
    name: "Triton Racing",
    logo: "council-member-logos/Triton-Racing.png",
    dark: true,
    does: "builds electric race cars for Formula Electric competitions.",
    headline: "Race car No. 2 is happening: the frame is done and the rest is in production.",
    pop: "Race car No. 2",
    more: [
      "Built and tuned the high-voltage power system and the low-voltage control boards.",
      "Machined the suspension, drivetrain and chassis parts, and started on the bodywork.",
      "Grew to 75 members.",
    ],
  },
  {
    id: "TritonBAJA",
    name: "Triton Baja",
    logo: "council-member-logos/Triton-BAJA.png",
    does: "builds off-road vehicles for the SAE Baja competition.",
    headline: "Finished the team's first complete off-road vehicle.",
    pop: "first complete off-road vehicle",
    more: [
      "It took more than 100 weekends of designing, building and testing.",
      "Members worked on the suspension, drivetrain, chassis and vehicle dynamics.",
    ],
  },
  {
    id: "TritonSolarCar",
    name: "Triton Solar Car",
    logo: "council-member-logos/TSC.png",
    does: "builds solar-powered cars.",
    headline: "Three quarters of the way through building its newest solar car.",
    pop: "Three quarters of the way",
    more: ["Signed 5 new corporate sponsors.", "50 members working on it."],
  },
  {
    id: "SASE",
    name: "SASE",
    logo: "council-member-logos/SASE.png",
    does: "connects Asian scientists and engineers with industry and leadership opportunities.",
    headline: "Sat 65 students down to dinner with 20 industry professionals.",
    pop: "65 students",
    more: [
      "5 career and networking events, with 160 student visits.",
      "Guests from Google, Apple, Qualcomm, IBM, Pfizer, Illumina and Collins Aerospace.",
    ],
  },
  {
    id: "NSBE",
    name: "NSBE",
    logo: "council-member-logos/NSBE.png",
    does: "works to grow the number of Black engineers who excel in school and at work.",
    headline: "Ran 6 career workshops and 5 study jams for Black engineering students.",
    pop: "6 career workshops and 5 study jams",
    more: ["Built community spaces for Black engineering students at UC San Diego.", "30 active members."],
  },
  {
    id: "TESC",
    name: "TESC",
    logo: "AllPages/TESC-logo-white.png",
    does: "is the council of UC San Diego's engineering student organizations.",
    headline: "Brought 1,000+ students to the DECaF career fair.",
    pop: "1,000+ students",
    more: [
      "Put 40+ engineering and STEM organizations in one place at Engineers on the Green.",
      "Connected students with employers and faculty across the Jacobs School of Engineering.",
    ],
  },
];
