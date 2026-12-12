// TESC board members, grouped into leadership (presidents and vice presidents) and committees.
// Photos live in public/member-pictures/ (with small WebP copies in public/member-pictures/small/).

export type BoardMember = {
  name: string;
  role: string;
  major?: string;
  image: string;
  linkedIn?: string;
  email?: string;
  /** CSS object-position value, e.g. "top", "center 5%". Defaults to "center". */
  imagePosition?: string;
  imageFit?: "cover" | "contain";
};

export type BoardCommittee = {
  name: string;
  lead?: BoardMember;
  members: BoardMember[];
};

/** Presidents and vice presidents, shown on larger cards at the top of the Board page. */
export const LEADERSHIP: BoardMember[] = [
  {
    name: "Hieu Nguyen",
    role: "Co-President",
    major: "Data Science, Applied Mathematics",
    image: "/member-pictures/Hieu-Nguyen.jpg",
    email: "hieu.nguyen@tescatucsd.org",
  },
  {
    name: "Nicole Fong",
    role: "Co-President",
    major: "Artificial Intelligence",
    image: "/member-pictures/Nicole-Fong.jpg",
    email: "nicolef@tescatucsd.org",
  },
  {
    name: "Aksh Malik",
    role: "VP Internal",
    major: "Computer Science",
    image: "/member-pictures/Aksh-Malik.jpg",
    email: "akshm@tescatucsd.org",
  },
  {
    name: "Eric Aguilar",
    role: "VP Events",
    major: "Structural Engineering",
    image: "/member-pictures/Eric-Aguilar.jpg",
    email: "e4aguilar@tescatucsd.org",
  },
  {
    name: "Timothy Bang",
    role: "VP Finance",
    major: "Economics",
    image: "/member-pictures/Timothy-Bang.jpg",
    email: "timothyb@tescatucsd.org",
  },
];

/**
 * Committees in the order shown on the Board page. From 1024px up the teams wrap like words in a line
 * (seven cards to a row), so this order packs large and small teams without leaving mostly empty rows.
 */
export const COMMITTEES: BoardCommittee[] = [
  {
    name: "Tech",
    lead: {
      name: "Hieu Nguyen",
      role: "Tech Lead",
      major: "Mathematics-Computer Science",
      image: "/member-pictures/Hieu-Nguyen.jpg",
      email: "hieu.nguyen@tesc.ucsd.edu",
    },
    members: [
      {
        name: "Jasper Huang",
        role: "Tech",
        image: "/member-pictures/Jasper-Huang.jpg",
        email: "jasper@tesc.ucsd.edu",
      },
      {
        name: "Ferrari Guan",
        role: "Tech",
        major: "Computer Engineering",
        image: "/member-pictures/Ferrari-Guan.jpg",
        email: "ferrari@tesc.ucsd.edu",
      },
      {
        name: "Thanh Trinh",
        role: "Tech",
        major: "Computer Engineering",
        image: "/member-pictures/Thanh-Trinh.jpg",
        linkedIn: "https://www.linkedin.com/in/thanh-trinh-329373245/",
        email: "thanh@tesc.ucsd.edu",
      },
      {
        name: "Alexander Radulescu",
        role: "Tech",
        major: "Computer Science",
        image: "/member-pictures/Alexander-Radulescu.jpg",
        linkedIn: "https://www.linkedin.com/in/alexander-radulescu-28b517262/",
        email: "alradulescu@ucsd.edu",
      },
    ],
  },
  {
    name: "Social",
    lead: {
      name: "Elizabeth Dam",
      role: "Social Lead",
      major: "Electrical Engineering",
      image: "/member-pictures/Elizabeth-Dam.jpg",
      email: "elizabeth@tesc.ucsd.edu",
    },
    members: [
      {
        name: "Varsha Vijayanand",
        role: "Social",
        major: "Aerospace Engineering",
        image: "/member-pictures/Profile_avatar_placeholder_large.png",
        email: "vvijayanand@ucsd.edu",
      },
    ],
  },
  {
    name: "Council",
    lead: {
      name: "Kevin Nava",
      role: "Council Lead",
      major: "Mechanical Engineering",
      image: "/member-pictures/Kevin-Nava.jpg",
      email: "kevinnava@tesc.ucsd.edu",
      imagePosition: "center 5%",
    },
    members: [
      {
        name: "Ashton Simbol",
        role: "Council",
        major: "Computer Science",
        image: "/member-pictures/Ashton-Simbol.jpg",
        email: "ashton@tesc.ucsd.edu",
      },
      {
        name: "Kevin Yang",
        role: "Council",
        major: "Computer Science",
        image: "/member-pictures/Kevin-Yang.jpg",
        email: "kevin@tesc.ucsd.edu",
      },
      {
        name: "Nabhya Gupta",
        role: "Council",
        major: "Computer Engineering",
        image: "/member-pictures/Nabhya-Gupta.jpg",
        email: "nabhya@tesc.ucsd.edu",
      },
      {
        name: "Alexander Radulescu",
        role: "Council",
        major: "Computer Science",
        image: "/member-pictures/Alexander-Radulescu.jpg",
        linkedIn: "https://www.linkedin.com/in/alexander-radulescu-28b517262/",
        email: "alradulescu@ucsd.edu",
      },
    ],
  },
  {
    name: "Finance",
    lead: {
      name: "Julia Nguyen",
      role: "Finance Lead",
      major: "Business Economics",
      image: "/member-pictures/Julia-Nguyen.jpg",
      email: "julia@tesc.ucsd.edu",
    },
    members: [],
  },
  {
    name: "Sponsorship",
    lead: {
      name: "Alexis Gonzalez",
      role: "Sponsorship Lead",
      major: "Structural Engineering",
      image: "/member-pictures/Alexis-Gonzalez.jpg",
      email: "alg045@ucsd.edu",
    },
    members: [],
  },
  {
    name: "Design",
    lead: {
      name: "Jonathan Ty",
      role: "Design Lead",
      major: "Computer Science",
      image: "/member-pictures/Jonathan-Ty.png",
      email: "ty@tesc.ucsd.edu",
    },
    members: [
      {
        name: "Anna Pham",
        role: "Design",
        major: "Chemical Engineering",
        image: "/member-pictures/Anna-Pham.jpeg",
        email: "anna@tesc.ucsd.edu",
      },
      {
        name: "Jenna Vo",
        role: "Design",
        major: "Aerospace Engineering",
        image: "/member-pictures/Jenna-Vo.jpeg",
        email: "jenna@tesc.ucsd.edu",
      },
    ],
  },
  {
    name: "ProDev",
    lead: {
      name: "Jade",
      role: "Prodev Lead",
      major: "Bioengineering",
      image: "/member-pictures/Profile_avatar_placeholder_large.png",
    },
    members: [
      {
        name: "Kai Velasco",
        role: "ProDev",
        major: "Structural Engineering",
        image: "/member-pictures/Kai-Velasco.jpg",
        email: "kai@tesc.ucsd.edu",
      },
      {
        name: "Jonathan",
        role: "ProDev",
        image: "/member-pictures/Profile_avatar_placeholder_large.png",
        email: "jonathan@tesc.ucsd.edu",
      },
    ],
  },
  {
    name: "Marketing",
    members: [
      {
        name: "Shruti Senthilram",
        role: "Marketing",
        major: "Computer Science",
        image: "/member-pictures/Shruti-Senthilram.jpg",
        email: "shruti@tesc.ucsd.edu",
      },
      {
        name: "Lasheana Dilian Husni",
        role: "Marketing",
        major: "Chemical Engineering",
        image: "/member-pictures/Lasheana_Dilian_Husni.webp",
        email: "ldhusni@ucsd.edu",
      },
      {
        name: "Selin Buyuksonmez",
        role: "Marketing",
        major: "Structural Engineering",
        image: "/member-pictures/Selin_Buyuksonmez.webp",
        email: "sbuyuksonmez@ucsd.edu",
      },
    ],
  },
];
