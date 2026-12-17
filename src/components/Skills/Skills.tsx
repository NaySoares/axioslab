"use client";

import { SkillBadge } from "./SkillBadge";
import { SkillNav } from "./SkillNav"
import { ISkill, skills } from "../../data";
import { useState } from "react";
import { SkillCard } from "./SkillCard";

export function Skills() {
  const [category, setCategory] = useState("Linguagens");
  const [openSkill, setOpenSkill] = useState<ISkill | null>(null);

  return (
    <div className="flex flex-1 flex-col gap-4 h-fit">
      <SkillNav categoryActive={category} setCategory={setCategory} />
      <div className="flex flex-1 flex-row gap-4 flex-wrap">
        {skills.map((skillData) => {
          if (skillData.category.includes(category)) {
            return (
              <SkillBadge
                key={skillData.skill}
                skill={skillData.skill}
                projects={skillData.related.length}
                onClick={() => setOpenSkill(skillData)}
              />
            );
          }
          return null;
        })}
      </div>
      {openSkill && (
        <SkillCard
          skill={openSkill || skills[0]}
          onClose={() => setOpenSkill(null)}
        />
      )}
    </div>
  )
}
