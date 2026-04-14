import React, { useState } from 'react';
import {
  Flame,
  ChevronDown,
  ChevronUp,
  Briefcase,
  TrendingUp,
  Target,
  Sparkles,
  Heart,
  Frown,
  Phone,
  Users,
  Award,
  Home,
  User,
  Rocket,
  Star,
  Fingerprint,
  BrainCircuit
} from 'lucide-react';

const App = () => {
  const [expandedSections, setExpandedSections] = useState({
    jobSeeking: true,
    workplace: true,
    matching: true
  });
  const [activeTab, setActiveTab] = useState('home');

  const hotAssessments = [
    { id: 1, title: '职业动力测评', icon: Rocket, color: 'text-orange-500', description: '探索你的内在驱动力' },
    { id: 2, title: '职业兴趣测评', icon: Star, color: 'text-amber-500', description: '发现你的真正兴趣所在' },
    { id: 3, title: '职业人格测评', icon: BrainCircuit, color: 'text-indigo-500', description: '解析你的性格特征' }
  ];

  const categories = {
    jobSeeking: {
      title: '求职择业',
      icon: Briefcase,
      color: 'text-blue-500',
      items: [
        { id: 1, title: '职业诉求大揭秘', description: '发现你的真实职业需求', icon: Target, iconColor: 'text-indigo-400' },
        { id: 2, title: '创业潜力测评', description: '评估你的创业可行性', icon: TrendingUp, iconColor: 'text-emerald-400' }
      ]
    },
    workplace: {
      title: '职场提升',
      icon: Award,
      color: 'text-purple-500',
      items: [
        { id: 1, title: '思维超能力解码', description: '解锁你的思维优势', icon: Sparkles, iconColor: 'text-amber-400' },
        { id: 2, title: '情商金字塔', description: '提升情商与沟通力', icon: Heart, iconColor: 'text-rose-400' },
        { id: 3, title: '职业焦虑测评', description: '缓解职场压力焦虑', icon: Frown, iconColor: 'text-slate-400' }
      ]
    },
    matching: {
      title: '岗位匹配',
      icon: Users,
      color: 'text-teal-500',
      items: [
        { id: 1, title: '销售代表', description: 'Sales Representative', icon: Phone, iconColor: 'text-blue-400', subtitle: '销售岗' },
        { id: 2, title: '电话销售', description: 'Tele-sales', icon: Phone, iconColor: 'text-cyan-400', subtitle: '销售岗' },
        { id: 3, title: '销售经理', description: 'Sales Manager', icon: Award, iconColor: 'text-violet-400', subtitle: '销售岗' }
      ]
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleButtonClick = (e, action) => {
    e.currentTarget.style.transform = 'scale(0.95)';
    setTimeout(() => {
      e.currentTarget.style.transform = 'scale(1)';
      action();
    }, 150);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 font-['Noto_Sans_SC'] relative overflow-hidden">
      {/* Background Decorative Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 opacity-5">
          <Briefcase className="w-32 h-32 text-blue-600" strokeWidth={1} />
        </div>
        <div className="absolute top-40 right-8 opacity-5">
          <BrainCircuit className="w-28 h-28 text-indigo-600" strokeWidth={1} />
        </div>
        <div className="absolute top-80 left-20 opacity-5">
          <Target className="w-24 h-24 text-purple-600" strokeWidth={1} />
        </div>
        <div className="absolute bottom-40 right-16 opacity-5">
          <Award className="w-20 h-20 text-amber-600" strokeWidth={1} />
        </div>
        <div className="absolute bottom-60 left-12 opacity-5">
          <Users className="w-16 h-16 text-teal-600" strokeWidth={1} />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-3">
          <Sparkles className="w-48 h-48 text-blue-400" strokeWidth={0.5} />
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 pb-20 space-y-6 relative z-10">
        {/* Hot Assessments Section */}
        <section className="pt-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 bg-gradient-to-br from-orange-400 to-red-400 rounded-xl">
              <Flame className="w-6 h-6 text-white" strokeWidth={2} />
            </div>
            <h2 className="text-xl font-semibold text-slate-800">热门测评</h2>
          </div>
          <div className="flex justify-center items-end gap-3">
            {/* Top 2 - Left */}
            {(() => {
              const assessment = hotAssessments[1];
              return (
                <button
                  key={assessment.id}
                  onClick={(e) => handleButtonClick(e, () => console.log(`Start ${assessment.title}`))}
                  className="w-[115px] h-[141px] flex-shrink-0 bg-white rounded-2xl p-2.5 shadow-sm hover:shadow-md transition-all duration-200 relative group flex flex-col"
                >
                  <div className="absolute -top-1 -right-1 bg-gradient-to-r from-slate-300 to-slate-400 text-white text-[8px] font-medium px-1 py-0.5 rounded-full shadow-sm">
                    Top 2
                  </div>
                  <div className={`mb-1.5 ${assessment.color}`}>
                    <assessment.icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-[11px] font-semibold text-slate-800 text-left leading-tight">{assessment.title}</h3>
                  <p className="text-[9px] text-slate-500 text-left mt-0.5 line-clamp-2 leading-tight">{assessment.description}</p>
                </button>
              );
            })()}

            {/* Top 1 - Center */}
            {(() => {
              const assessment = hotAssessments[0];
              return (
                <button
                  key={assessment.id}
                  onClick={(e) => handleButtonClick(e, () => console.log(`Start ${assessment.title}`))}
                  className="w-[141px] h-[166px] flex-shrink-0 bg-white rounded-2xl p-3 shadow-md hover:shadow-lg transition-all duration-200 relative group flex flex-col"
                >
                  <div className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-[9px] font-medium px-1.5 py-0.5 rounded-full shadow-sm">
                    Top 1
                  </div>
                  <div className={`mb-2 ${assessment.color}`}>
                    <assessment.icon className="w-9 h-9" strokeWidth={2} />
                  </div>
                  <h3 className="text-xs font-semibold text-slate-800 text-left leading-tight">{assessment.title}</h3>
                  <p className="text-[10px] text-slate-500 text-left mt-1 line-clamp-2 leading-tight">{assessment.description}</p>
                </button>
              );
            })()}

            {/* Top 3 - Right */}
            {(() => {
              const assessment = hotAssessments[2];
              return (
                <button
                  key={assessment.id}
                  onClick={(e) => handleButtonClick(e, () => console.log(`Start ${assessment.title}`))}
                  className="w-[102px] h-[128px] flex-shrink-0 bg-white rounded-2xl p-2 shadow-sm hover:shadow-md transition-all duration-200 relative group flex flex-col"
                >
                  <div className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-600 to-amber-700 text-white text-[8px] font-medium px-1 py-0.5 rounded-full shadow-sm">
                    Top 3
                  </div>
                  <div className={`mb-1.5 ${assessment.color}`}>
                    <assessment.icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-[11px] font-semibold text-slate-800 text-left leading-tight">{assessment.title}</h3>
                  <p className="text-[9px] text-slate-500 text-left mt-0.5 line-clamp-2 leading-tight">{assessment.description}</p>
                </button>
              );
            })()}
          </div>
        </section>

        {/* Category Sections */}
        {Object.entries(categories).map(([key, category]) => {
          const isExpanded = expandedSections[key];
          const CategoryIcon = category.icon;

          return (
            <section key={key} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <button
                onClick={() => toggleSection(key)}
                className="w-full px-5 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 ${category.color}`}>
                    <CategoryIcon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h2 className="text-lg font-semibold text-slate-800">{category.title}</h2>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-slate-400" strokeWidth={1.5} />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" strokeWidth={1.5} />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-slate-100/50 divide-y divide-slate-50">
                  {category.items.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <div key={item.id} className="px-4 py-3 flex items-center gap-3 hover:bg-slate-50/30 transition-colors">
                        <div className={`p-2.5 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100/50 ${item.iconColor}`}>
                          <ItemIcon className="w-5 h-5" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-medium text-slate-700 truncate">{item.title}</h3>
                            {item.subtitle && (
                              <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-full">
                                {item.subtitle}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 truncate mt-0.5">{item.description}</p>
                        </div>
                        <button
                          onClick={(e) => handleButtonClick(e, () => console.log(`Start ${item.title}`))}
                          className="flex-shrink-0 bg-gradient-to-r from-peach-200 to-pink-200 text-slate-700 text-xs font-medium px-4 py-2 rounded-full hover:shadow-md transition-all duration-200 active:scale-95"
                        >
                          立即测评
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-100/50">
        <div className="max-w-md mx-auto flex">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'home' ? 'text-blue-500' : 'text-slate-400'
            }`}
          >
            <Home className="w-5 h-5" strokeWidth={activeTab === 'home' ? 2.5 : 1.5} />
            <span className="text-xs font-medium">首页</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'profile' ? 'text-blue-500' : 'text-slate-400'
            }`}
          >
            <User className="w-5 h-5" strokeWidth={activeTab === 'profile' ? 2.5 : 1.5} />
            <span className="text-xs font-medium">我的</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;
