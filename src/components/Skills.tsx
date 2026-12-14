import React, { useState, useMemo } from 'react';
import {
  Code2,
  Globe,
  Database,
  Cpu,
  Server,
  GitBranch,
  Sparkles,
  Terminal,
  Shield,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SkillDetail } from '../types';
import {
  getContainerClass,
  getSectionPaddingClass,
  getRadiusClass,
  getCardStyleClass,
} from '../lib/appearance';
import { SectionHeader, Reveal } from './SectionHeader';

export const Skills: React.FC = () => {
  const { skillCategories, cmsConfig } = usePortfolio();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const secCfg = cmsConfig.layout.sections.find((s) => s.id === 'skills');
  const containerClass = getContainerClass(cmsConfig.appearance.containerWidth);
  const paddingClass = getSectionPaddingClass(cmsConfig.appearance.sectionSpacing, secCfg?.spacing);
  const radiusClass = getRadiusClass(cmsConfig.appearance.borderRadius);
  const cardStyleClass = getCardStyleClass(cmsConfig.appearance.cardStyle);

  const totalSkillsCount = useMemo(
    () => skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0),
    [skillCategories]
  );

  const visibleCategories = useMemo(() => {
    if (selectedCategoryId === 'all') return skillCategories;
    return skillCategories.filter((c) => c.id === selectedCategoryId);
  }, [skillCategories, selectedCategoryId]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-violet-600 dark:text-violet-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'Server':
        return <Server className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      case 'GitBranch':
        return <GitBranch className="w-5 h-5 text-rose-600 dark:text-rose-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'Shield':
        return <Shield className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
      default:
        return <Terminal className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
    }
  };

  return (
    <section
      id="skills"
      className={`${paddingClass} border-b border-slate-200 dark:border-slate-800/70`}
    >
      <div className={containerClass}>
        <Reveal>
          <SectionHeader
            icon={<Code2 className="w-5 h-5" />}
            eyebrow="Technical Stack"
            title={secCfg?.title || 'Technical Skills'}
            subtitle={secCfg?.subtitle || 'Categorized Programming & Computer Science Foundations'}
            rightSlot={
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                <span>
                  {skillCategories.length} Categories · {totalSkillsCount} Skills
                </span>
              </div>
            }
          />
        </Reveal>

        {/* Category Filter Bar */}
        {skillCategories.length > 2 && (
          <Reveal delay={0.03}>
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-2 mb-8"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategoryId === 'all'}
                onClick={() => setSelectedCategoryId('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                  selectedCategoryId === 'all'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm shadow-cyan-500/20'
                    : 'bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
                }`}
              >
                All ({skillCategories.length})
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategoryId === cat.id}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                    selectedCategoryId === cat.id
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold shadow-sm shadow-cyan-500/20'
                      : 'bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, catIdx) => {
            const detailMap = new Map<string, SkillDetail>(
              (category.skillDetails || []).map((d) => [d.name.toLowerCase(), d])
            );
            const hasRichDetails = (category.skillDetails || []).some(
              (d) => d.description || d.proficiency
            );

            return (
              <Reveal key={category.id} delay={Math.min(catIdx * 0.04, 0.2)}>
                <div
                  className={`h-full ${radiusClass} ${cardStyleClass} portfolio-card-hover p-6 flex flex-col justify-between group`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 group-hover:border-cyan-500/40 transition-colors shrink-0">
                          {getIcon(category.iconName)}
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                          {category.title}
                        </h3>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/20 text-[11px] font-mono tabular-nums text-blue-600 dark:text-cyan-300 shrink-0">
                        {category.skills.length}
                      </span>
                    </div>

                    {hasRichDetails ? (
                      <ul className="space-y-2.5">
                        {category.skills.map((skill, idx) => {
                          const detail = detailMap.get(skill.toLowerCase());
                          return (
                            <li
                              key={`${category.id}-${skill}-${idx}`}
                              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200/80 dark:border-slate-800/80 space-y-1"
                            >
                              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-mono font-medium">
                                <span className="flex items-center gap-2 min-w-0">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                                  <span className="truncate">{skill}</span>
                                </span>
                                {detail?.proficiency && (
                                  <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 text-[10px] font-sans font-semibold text-blue-600 dark:text-cyan-300 shrink-0">
                                    {detail.proficiency}
                                  </span>
                                )}
                              </div>
                              {detail?.description && (
                                <p className="text-xs text-slate-500 dark:text-slate-400 pl-5.5 leading-relaxed">
                                  {detail.description}
                                </p>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill, idx) => (
                          <span
                            key={`${category.id}-${skill}-${idx}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950/85 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 text-xs sm:text-sm font-mono font-medium text-slate-700 dark:text-slate-200 transition-colors"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                            <span>{skill}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-slate-100 dark:border-slate-800/70 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    <span>{category.skills.length} Technologies</span>
                    <span className="text-blue-600 dark:text-cyan-400/90">Core Competency</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
