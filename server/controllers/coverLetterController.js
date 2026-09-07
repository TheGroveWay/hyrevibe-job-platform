const CoverLetter = require("../models/CoverLetter");
const Application = require("../models/Application");
const User = require("../models/User");

/*
=========================================================
HELPER FUNCTIONS
=========================================================
*/

const cleanArray = (items = []) => {
  return Array.isArray(items)
    ? items.filter(Boolean)
    : [];
};

const normalizeText = (text = "") => {
  return String(text)
    .toLowerCase()
    .replace(/[^\w+#.-]/g, " ");
};

const containsKeyword = (text, keyword) => {
  return normalizeText(text).includes(
    normalizeText(keyword)
  );
};

/*
=========================================================
COMMON JOB SKILLS

This gives HyreVibe a basic understanding of common
skills employers may mention in job descriptions.
=========================================================
*/

const COMMON_SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Angular",
  "Vue",
  "Node.js",
  "Express",
  "MongoDB",
  "SQL",
  "MySQL",
  "PostgreSQL",
  "Oracle",
  "Java",
  "Python",
  "C#",
  ".NET",
  "HTML",
  "CSS",
  "REST API",
  "API",
  "Git",
  "GitHub",
  "AWS",
  "Azure",
  "Docker",
  "Linux",
  "Android",
  "Kotlin",
  "Agile",
  "Scrum",
  "testing",
  "automation",
  "quality assurance",
  "QA",
  "data analysis",
  "database",
  "troubleshooting",
  "problem solving",
  "communication",
  "leadership",
  "teamwork",
  "collaboration",
  "customer service",
  "project management",
  "requirements gathering",
  "business analysis",
  "documentation",
  "technical support",
];

/*
=========================================================
DETECT IMPORTANT SKILLS FROM JOB DESCRIPTION
=========================================================
*/

const detectJobSkills = (
  jobDescription = "",
  candidateSkills = []
) => {
  const possibleSkills = [
    ...COMMON_SKILLS,
    ...candidateSkills,
  ];

  const matches = [];

  possibleSkills.forEach((skill) => {
    if (
      skill &&
      containsKeyword(jobDescription, skill)
    ) {
      const alreadyAdded = matches.some(
        (item) =>
          item.toLowerCase() === skill.toLowerCase()
      );

      if (!alreadyAdded) {
        matches.push(skill);
      }
    }
  });

  return matches.slice(0, 8);
};

/*
=========================================================
FIND RELEVANT EXPERIENCE
=========================================================
*/

const scoreExperience = (
  experience,
  jobSkills
) => {
  const searchableText = [
    experience.position,
    experience.company,
    experience.description,
    ...(experience.bullets || []),
  ].join(" ");

  let score = 0;

  jobSkills.forEach((skill) => {
    if (containsKeyword(searchableText, skill)) {
      score += 2;
    }
  });

  if (experience.currentRole) {
    score += 1;
  }

  return score;
};

const findRelevantExperience = (
  experience = [],
  jobSkills = []
) => {
  return cleanArray(experience)
    .map((item) => ({
      ...item,
      relevanceScore: scoreExperience(
        item,
        jobSkills
      ),
    }))
    .sort(
      (a, b) =>
        b.relevanceScore - a.relevanceScore
    )
    .slice(0, 2);
};

/*
=========================================================
FIND RELEVANT PROJECTS
=========================================================
*/

const scoreProject = (
  project,
  jobSkills
) => {
  const searchableText = [
    project.name,
    project.role,
    project.description,
    ...(project.bullets || []),
    ...(project.technologies || []),
  ].join(" ");

  let score = 0;

  jobSkills.forEach((skill) => {
    if (containsKeyword(searchableText, skill)) {
      score += 2;
    }
  });

  return score;
};

const findRelevantProjects = (
  projects = [],
  jobSkills = []
) => {
  return cleanArray(projects)
    .map((item) => ({
      ...item,
      relevanceScore: scoreProject(
        item,
        jobSkills
      ),
    }))
    .sort(
      (a, b) =>
        b.relevanceScore - a.relevanceScore
    )
    .slice(0, 2);
};

/*
=========================================================
SENTENCE HELPERS
=========================================================
*/

const joinNaturalList = (items = []) => {
  const cleaned = cleanArray(items);

  if (cleaned.length === 0) {
    return "";
  }

  if (cleaned.length === 1) {
    return cleaned[0];
  }

  if (cleaned.length === 2) {
    return `${cleaned[0]} and ${cleaned[1]}`;
  }

  return `${cleaned
    .slice(0, -1)
    .join(", ")}, and ${
    cleaned[cleaned.length - 1]
  }`;
};

const cleanBulletForSentence = (
  bullet = ""
) => {
  let cleaned = bullet.trim();

  if (!cleaned) {
    return "";
  }

  cleaned = cleaned.replace(/[.!]+$/, "");

  return cleaned;
};

const lowerFirstCharacter = (text = "") => {
  if (!text) {
    return "";
  }

  return (
    text.charAt(0).toLowerCase() +
    text.slice(1)
  );
};

/*
=========================================================
BUILD EXPERIENCE PARAGRAPH
=========================================================
*/

const buildExperienceParagraph = (
  experience,
  matchedSkills
) => {
  if (!experience) {
    return "";
  }

  const position =
    experience.position || "previous role";

  const company =
    experience.company || "my previous employer";

  const bullets = cleanArray(
    experience.bullets
  );

  let paragraph =
    `My experience as ${position} at ${company} ` +
    `has strengthened the practical skills I would bring to this position.`;

  if (bullets.length > 0) {
    const firstBullet =
      cleanBulletForSentence(bullets[0]);

    paragraph +=
      ` In this role, I ${lowerFirstCharacter(
        firstBullet
      )}.`;
  } else if (experience.description) {
    paragraph += ` ${experience.description.trim()}`;

    if (!paragraph.endsWith(".")) {
      paragraph += ".";
    }
  }

  if (matchedSkills.length > 0) {
    paragraph +=
      ` This experience has helped me develop strengths in ${joinNaturalList(
        matchedSkills.slice(0, 3)
      )}, which align well with the requirements of the role.`;
  }

  return paragraph;
};

/*
=========================================================
BUILD PROJECT PARAGRAPH
=========================================================
*/

const buildProjectParagraph = (
  project,
  matchedSkills
) => {
  if (!project) {
    return "";
  }

  const projectName =
    project.name || "a recent project";

  const technologies = cleanArray(
    project.technologies
  );

  let paragraph =
    `I have also developed relevant technical experience through ${projectName}`;

  if (technologies.length > 0) {
    paragraph += `, where I worked with ${joinNaturalList(
      technologies.slice(0, 4)
    )}`;
  }

  paragraph += ".";

  const bullets = cleanArray(
    project.bullets
  );

  if (bullets.length > 0) {
    const firstBullet =
      cleanBulletForSentence(bullets[0]);

    paragraph += ` Through this project, I ${lowerFirstCharacter(
      firstBullet
    )}.`;
  } else if (project.description) {
    paragraph += ` ${project.description.trim()}`;

    if (!paragraph.endsWith(".")) {
      paragraph += ".";
    }
  }

  if (matchedSkills.length > 0) {
    paragraph +=
      ` The project gave me hands-on experience applying ${joinNaturalList(
        matchedSkills.slice(0, 3)
      )} in a practical setting.`;
  }

  return paragraph;
};

/*
=========================================================
BUILD EDUCATION SENTENCE
=========================================================
*/

const buildEducationSentence = (
  education = []
) => {
  const item = cleanArray(education)[0];

  if (!item) {
    return "";
  }

  const program =
    item.program || item.credential;

  if (!program || !item.school) {
    return "";
  }

  let sentence =
    `My studies in ${program} at ${item.school} have provided a strong foundation in technical problem solving`;

  const coursework = cleanArray(
    item.relevantCoursework
  );

  if (coursework.length > 0) {
    sentence += `, including coursework in ${joinNaturalList(
      coursework.slice(0, 3)
    )}`;
  }

  sentence += ".";

  return sentence;
};

/*
=========================================================
RULE-BASED COVER LETTER GENERATOR
=========================================================
*/

const generateCoverLetter = ({
  user,
  company,
  position,
  hiringManager,
  jobDescription,
  emphasis = "Balanced",
  additionalInstructions = "",
}) => {
  const profile = user.profile || {};

  const candidateSkills =
    cleanArray(profile.skills);

  const jobSkills = detectJobSkills(
    jobDescription,
    candidateSkills
  );

  const matchingCandidateSkills =
    candidateSkills.filter((skill) =>
      jobSkills.some(
        (jobSkill) =>
          jobSkill.toLowerCase() ===
          skill.toLowerCase()
      )
    );

  const relevantExperience =
    findRelevantExperience(
      profile.experience,
      jobSkills
    );

  const relevantProjects =
    findRelevantProjects(
      profile.projects,
      jobSkills
    );

  const candidateName = [
    user.firstName,
    user.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  const greeting = hiringManager
    ? `Dear ${hiringManager},`
    : "Dear Hiring Manager,";

  /*
  -----------------------------
  OPENING PARAGRAPH
  -----------------------------
  */

  let opening = `I am excited to apply for the ${position} position at ${company}.`;

  if (matchingCandidateSkills.length > 0) {
    opening +=
      ` With experience developing skills in ${joinNaturalList(
        matchingCandidateSkills.slice(0, 3)
      )}, I am prepared to contribute to the responsibilities outlined for this role.`;
  } else if (profile.professionalTitle) {
    opening +=
      ` My background as ${profile.professionalTitle} has prepared me to contribute effectively while continuing to grow within the role.`;
  } else {
    opening +=
      ` My combination of education, practical experience, and professional skills would allow me to contribute effectively to your team.`;
  }

  /*
  -----------------------------
  BODY PARAGRAPHS
  -----------------------------
  */

  const bodyParagraphs = [];

  const experienceParagraph =
    buildExperienceParagraph(
      relevantExperience[0],
      jobSkills
    );

  const projectParagraph =
    buildProjectParagraph(
      relevantProjects[0],
      jobSkills
    );

  const educationSentence =
    buildEducationSentence(
      profile.education
    );

  if (
    emphasis === "Projects" &&
    projectParagraph
  ) {
    bodyParagraphs.push(
      projectParagraph
    );

    if (experienceParagraph) {
      bodyParagraphs.push(
        experienceParagraph
      );
    }
  } else if (
    emphasis === "Education" &&
    educationSentence
  ) {
    let educationParagraph =
      educationSentence;

    if (projectParagraph) {
      educationParagraph +=
        ` ${projectParagraph}`;
    }

    bodyParagraphs.push(
      educationParagraph
    );

    if (experienceParagraph) {
      bodyParagraphs.push(
        experienceParagraph
      );
    }
  } else {
    if (experienceParagraph) {
      bodyParagraphs.push(
        experienceParagraph
      );
    }

    if (projectParagraph) {
      bodyParagraphs.push(
        projectParagraph
      );
    }
  }

  if (bodyParagraphs.length === 0) {
    let fallback =
      `My background has helped me develop strong problem-solving, communication, and adaptability skills.`;

    if (educationSentence) {
      fallback += ` ${educationSentence}`;
    }

    fallback +=
      ` I would welcome the opportunity to apply these strengths while learning the systems, processes, and responsibilities specific to ${company}.`;

    bodyParagraphs.push(fallback);
  }

  /*
  -----------------------------
  CLOSING
  -----------------------------
  */

  let closing =
    `I would welcome the opportunity to discuss how my background and skills could contribute to ${company} as your next ${position}. Thank you for your time and consideration.`;

  /*
  We keep additional instructions stored in the
  request for future improvements, but we don't
  blindly insert them into the letter because
  they may be commands rather than candidate facts.
  */

  if (additionalInstructions) {
    console.log(
      "Cover letter additional instructions:",
      additionalInstructions
    );
  }

  return [
    greeting,
    "",
    opening,
    "",
    ...bodyParagraphs.flatMap(
      (paragraph) => [
        paragraph,
        "",
      ]
    ),
    closing,
    "",
    "Sincerely,",
    candidateName,
  ]
    .join("\n")
    .trim();
};

/*
=========================================================
CREATE COVER LETTER
=========================================================
*/

const createCoverLetter = async (
  req,
  res
) => {
  try {
    const {
      applicationId,
      company,
      position,
      hiringManager,
      jobDescription,
      emphasis,
      additionalInstructions,
    } = req.body;

    if (!company?.trim()) {
      return res.status(400).json({
        message:
          "Company name is required.",
      });
    }

    if (!position?.trim()) {
      return res.status(400).json({
        message:
          "Position is required.",
      });
    }

    if (!jobDescription?.trim()) {
      return res.status(400).json({
        message:
          "Paste the job description so HyreVibe can tailor the cover letter.",
      });
    }

    let application = null;

    if (applicationId) {
      application =
        await Application.findOne({
          _id: applicationId,
          user: req.user._id,
        });

      if (!application) {
        return res.status(404).json({
          message:
            "The selected application could not be found.",
        });
      }
    }

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      return res.status(404).json({
        message:
          "User account not found.",
      });
    }

    const content =
      generateCoverLetter({
        user,
        company: company.trim(),
        position: position.trim(),
        hiringManager:
          hiringManager?.trim() || "",
        jobDescription:
          jobDescription.trim(),
        emphasis:
          emphasis || "Balanced",
        additionalInstructions:
          additionalInstructions || "",
      });

    const coverLetter =
      await CoverLetter.create({
        user: req.user._id,

        application:
          application?._id || null,

        company:
          company.trim(),

        position:
          position.trim(),

        hiringManager:
          hiringManager?.trim() || "",

        jobDescription:
          jobDescription.trim(),

        content,
      });

    return res.status(201).json({
      message:
        "Cover letter generated successfully.",
      coverLetter,
    });
  } catch (error) {
    console.error(
      "Create cover letter error:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to generate your cover letter.",
    });
  }
};

/*
=========================================================
GET COVER LETTERS
=========================================================
*/

const getCoverLetters = async (
  req,
  res
) => {
  try {
    const coverLetters =
      await CoverLetter.find({
        user: req.user._id,
      }).sort({
        createdAt: -1,
      });

    return res.status(200).json({
      coverLetters,
    });
  } catch (error) {
    console.error(
      "Get cover letters error:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to load cover letters.",
    });
  }
};

/*
=========================================================
UPDATE COVER LETTER
=========================================================
*/

const updateCoverLetter = async (
  req,
  res
) => {
  try {
    const coverLetter =
      await CoverLetter.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

    if (!coverLetter) {
      return res.status(404).json({
        message:
          "Cover letter not found.",
      });
    }

    const {
      company,
      position,
      hiringManager,
      jobDescription,
      content,
    } = req.body;

    if (company !== undefined) {
      coverLetter.company =
        company.trim();
    }

    if (position !== undefined) {
      coverLetter.position =
        position.trim();
    }

    if (hiringManager !== undefined) {
      coverLetter.hiringManager =
        hiringManager.trim();
    }

    if (jobDescription !== undefined) {
      coverLetter.jobDescription =
        jobDescription.trim();
    }

    if (content !== undefined) {
      coverLetter.content =
        content.trim();
    }

    const updatedCoverLetter =
      await coverLetter.save();

    return res.status(200).json({
      message:
        "Cover letter updated successfully.",
      coverLetter:
        updatedCoverLetter,
    });
  } catch (error) {
    console.error(
      "Update cover letter error:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to update cover letter.",
    });
  }
};

/*
=========================================================
DELETE COVER LETTER
=========================================================
*/

const deleteCoverLetter = async (
  req,
  res
) => {
  try {
    const coverLetter =
      await CoverLetter.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

    if (!coverLetter) {
      return res.status(404).json({
        message:
          "Cover letter not found.",
      });
    }

    await coverLetter.deleteOne();

    return res.status(200).json({
      message:
        "Cover letter deleted successfully.",
    });
  } catch (error) {
    console.error(
      "Delete cover letter error:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to delete cover letter.",
    });
  }
};

module.exports = {
  createCoverLetter,
  getCoverLetters,
  updateCoverLetter,
  deleteCoverLetter,
};