import React, { useState } from 'react';
import {
  Box,
  Boxes,
  BrainCircuit,
  Braces,
  Cloud,
  CodeXml,
  Coffee,
  Component,
  Cpu,
  Database,
  Figma,
  Flame,
  FlaskConical,
  GitBranch,
  LaptopMinimal,
  Layers,
  Network,
  Palette,
  RefreshCcw,
  ScanFace,
  Send,
  ShieldCheck,
  Smartphone,
  Terminal,
  Workflow
} from 'lucide-react';

const SkillsSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skills = [
    {
      category: 'Programming Languages',
      items: ['HTML', 'CSS', 'JavaScript', 'Python', 'C', 'Java', 'C++', 'C#', 'PHP', 'Kotlin', 'SQL']
    },
    {
      category: 'Frameworks & Libraries',
      items: ['React', 'Angular', 'Vue', 'Django', 'Flask', 'ASP.NET Core', 'Bootstrap', 'Jetpack Compose', 'XML', 'MediaPipe']
    },
    {
      category: 'Tools & Platforms',
      items: ['Git/GitHub', 'Docker', 'AWS', 'Google Cloud', 'Azure', 'Firebase', 'VS Code', 'IntelliJ IDEA', 'Android Studio', 'Postman', 'Figma', 'Arduino']
    },
    {
      category: 'Databases',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'MariaDB']
    },
    {
      category: 'Concepts & Methodologies',
      items: ['OOP', 'SOLID Principles', 'Design Patterns', 'Agile/Scrum', 'System Design', 'UML Design', 'Web Development', 'Mobile Development']
    },
    {
      category: 'Cloud & Data',
      items: ['CI/CD Pipeline', 'AWS/Azure Basics', 'Data Structures & Algorithms', 'Machine Learning', 'Generative AI']
    },
  ];

  const skillIcons = {
    HTML: CodeXml,
    CSS: Palette,
    JavaScript: Braces,
    Python: Terminal,
    C: Braces,
    Java: Coffee,
    'C++': Braces,
    'C#': Braces,
    PHP: CodeXml,
    Kotlin: Smartphone,
    SQL: Database,
    React: Component,
    Angular: Layers,
    Vue: Layers,
    Django: FlaskConical,
    Flask: FlaskConical,
    'ASP.NET Core': Component,
    Bootstrap: Layers,
    'Jetpack Compose': Smartphone,
    XML: CodeXml,
    MediaPipe: ScanFace,
    'Git/GitHub': GitBranch,
    Docker: Box,
    AWS: Cloud,
    'Google Cloud': Cloud,
    Azure: Cloud,
    Firebase: Flame,
    'VS Code': LaptopMinimal,
    'IntelliJ IDEA': LaptopMinimal,
    'Android Studio': Smartphone,
    Postman: Send,
    Figma,
    Arduino: Cpu,
    PostgreSQL: Database,
    MySQL: Database,
    MongoDB: Database,
    SQLite: Database,
    MariaDB: Database,
    OOP: Boxes,
    'SOLID Principles': ShieldCheck,
    'Design Patterns': Workflow,
    'Agile/Scrum': RefreshCcw,
    'System Design': Network,
    'UML Design': Workflow,
    'Web Development': CodeXml,
    'Mobile Development': Smartphone,
    'CI/CD Pipeline': Workflow,
    'AWS/Azure Basics': Cloud,
    'Data Structures & Algorithms': Network,
    'Machine Learning': BrainCircuit,
    'Generative AI': BrainCircuit
  };

  return (
    <section id="skills" className="py-24 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <span className="text-pink-500 font-medium text-sm uppercase tracking-wider">My Toolkit</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
              Skills & Technologies
            </h2>
          </div>
          <aside className="learning-sticky-note" aria-label="Currently learning Copilot Studio agents">
            <span className="learning-sticky-note-label">Currently learning</span>
            <p>Copilot Studio agents</p>
          </aside>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skillSet, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-pink-500 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {skillSet.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillSet.items.map((skill, skillIndex) => {
                  const SkillIcon = skillIcons[skill] || CodeXml;
                  const doodleTone = `skill-doodle-tone-${skillIndex % 3}`;

                  return (
                  <span
                    key={skill}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className={`skill-chip flex items-center gap-1.5 px-3 py-1.5 bg-white text-gray-700 rounded-lg text-sm font-medium border border-gray-200 transition-all duration-300 cursor-default ${
                      hoveredSkill === skill 
                        ? 'border-pink-500 text-pink-500 scale-110 shadow-md' 
                        : 'hover:border-pink-300'
                    }`}
                  >
                    <SkillIcon
                      className={`skill-doodle-icon ${doodleTone}`}
                      size={15}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    {skill}
                  </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;