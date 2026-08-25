export type Grade5MathSkill =
  | "addition"
  | "subtraction"
  | "multiplication"
  | "division"
  | "fractions"
  | "decimals"
  | "geometry"
  | "wordProblems";

export const grade5MathSkills: Grade5MathSkill[] = [
  "addition",
  "subtraction",
  "multiplication",
  "division",
  "fractions",
  "decimals",
  "geometry",
  "wordProblems",
];

export function getGrade5MathSkillName(
  skill: Grade5MathSkill
): string {
  const names: Record<Grade5MathSkill, string> = {
    addition: "phép cộng",
    subtraction: "phép trừ",
    multiplication: "phép nhân",
    division: "phép chia",
    fractions: "phân số",
    decimals: "số thập phân",
    geometry: "hình học",
    wordProblems: "bài toán có lời văn",
  };

  return names[skill];
}