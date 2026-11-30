// 部署と課の一覧
export const deptSections = [
  { dept: "管理部", sections: ["管理課"] },
  { dept: "技術部", sections: ["開発1課", "開発2課"] },
  { dept: "営業部", sections: ["営業1課", "営業2課", "営業3課"] },
];

// 部署の選択肢
export const depts = deptSections.map((d) => d.dept);

// すべての課の選択肢
export const allSections = deptSections.flatMap((d) => d.sections);
