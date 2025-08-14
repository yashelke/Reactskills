  // import React, { useState, useEffect } from "react";
  // import {
  //   FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaPython,
  //   FaGitAlt, FaJava, FaGithub, FaHeart
  // } from "react-icons/fa";
  // import { SiMongodb, SiJavascript } from "react-icons/si";
  // import { AiFillLike, AiFillDislike } from "react-icons/ai";

  // export default function SkillsCard() {
  //   const skills = [
  //     { name: "React", icon: <FaReact color="#61DBFB" />, level: 90, proficiency: "expert" },
  //     { name: "JavaScript", icon: <SiJavascript color="#f7df1e" />, level: 85, proficiency: "advanced" },
  //     { name: "HTML5", icon: <FaHtml5 color="#e34c26" />, level: 95, proficiency: "expert" },
  //     { name: "CSS3", icon: <FaCss3Alt color="#264de4" />, level: 90, proficiency: "expert" },
  //     { name: "Node.js", icon: <FaNodeJs color="#68a063" />, level: 80, proficiency: "advanced" },
  //     { name: "MongoDB", icon: <SiMongodb color="#4DB33D" />, level: 75, proficiency: "intermediate" },
  //     { name: "Python", icon: <FaPython color="#3776AB" />, level: 70, proficiency: "intermediate" },
  //     { name: "Git", icon: <FaGitAlt color="#F1502F" />, level: 85, proficiency: "advanced" },
  //     { name: "Java", icon: <FaJava color="#007396" />, level: 85, proficiency: "advanced" },
  //     { name: "GitHub", icon: <FaGithub color="#181717" />, level: 90, proficiency: "expert" },
  //   ];

  //   const [hearted, setHearted] = useState(Array(skills.length).fill(false));
  //   const [liked, setLiked] = useState(Array(skills.length).fill(false));
  //   const [disliked, setDisliked] = useState(Array(skills.length).fill(false));

  //   const toggleHeart = (index) => {
  //     const updated = [...hearted];
  //     updated[index] = !updated[index];
  //     setHearted(updated);
  //   };

  //   const toggleLike = (index) => {
  //     const updatedLiked = [...liked];
  //     const updatedDisliked = [...disliked];
      
  //     updatedLiked[index] = !updatedLiked[index];
  //     if (updatedLiked[index]) {
  //       updatedDisliked[index] = false;
  //     }
      
  //     setLiked(updatedLiked);
  //     setDisliked(updatedDisliked);
  //   };

  //   const toggleDislike = (index) => {
  //     const updatedLiked = [...liked];
  //     const updatedDisliked = [...disliked];
      
  //     updatedDisliked[index] = !updatedDisliked[index];
  //     if (updatedDisliked[index]) {
  //       updatedLiked[index] = false;
  //     }
      
  //     setLiked(updatedLiked);
  //     setDisliked(updatedDisliked);
  //   };

  //   const getStats = () => {
  //     const totalSkills = skills.length;
  //     const avgProficiency = Math.round(skills.reduce((sum, skill) => sum + skill.level, 0) / totalSkills);
  //     const expertSkills = skills.filter(skill => skill.proficiency === 'expert').length;
  //     const learningSkills = skills.filter(skill => skill.proficiency === 'beginner' || skill.proficiency === 'intermediate').length;
      
  //     return { totalSkills, avgProficiency, expertSkills, learningSkills };
  //   };

  //   const stats = getStats();

  //   const getProficiencyLevel = (level) => {
  //     if (level >= 90) return 'expert';
  //     if (level >= 75) return 'advanced';
  //     if (level >= 60) return 'intermediate';
  //     return 'beginner';
  //   };

  //   return (
  //     <>
  //     {/* // <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-600 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 transition-all duration-300">
  //     //   <div className="max-w-7xl mx-auto p-5">
  //     //     <div className="text-center mb-8">
  //     //       <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 dark:from-cyan-300 dark:to-white bg-clip-text text-transparent">
  //     //         Skills Dashboard
  //     //       </h1>
  //     //     </div> */}
     
  // <div className="h-screen w-full flex flex-col bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-600 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 transition-all duration-300">
  //   <div className="flex-1 max-w-7xl mx-auto p-5 w-full flex flex-col">
  //     <div className="text-center mb-8">
  //       <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 dark:from-cyan-300 dark:to-white bg-clip-text text-transparent">
  //         Skills Dashboard
  //       </h1>
  //     </div>


  //         {/* Stats Grid */}
  //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
  //           <div className="bg-white/20 dark:bg-gray-800/40 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/10 dark:border-gray-700/50 hover:transform hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl">
  //             <div className="text-3xl font-bold text-white dark:text-cyan-300 mb-2">
  //               {stats.totalSkills}
  //             </div>
  //             <div className="text-sm text-blue-100 dark:text-gray-300 font-medium uppercase tracking-wider">
  //               Total Skills
  //             </div>
  //           </div>
            
  //           <div className="bg-white/20 dark:bg-gray-800/40 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/10 dark:border-gray-700/50 hover:transform hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl">
  //             <div className="text-3xl font-bold text-white dark:text-cyan-300 mb-2">
  //               {stats.avgProficiency}%
  //             </div>
  //             <div className="text-sm text-blue-100 dark:text-gray-300 font-medium uppercase tracking-wider">
  //               Avg Proficiency
  //             </div>
  //           </div>
            
  //           <div className="bg-white/20 dark:bg-gray-800/40 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/10 dark:border-gray-700/50 hover:transform hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl">
  //             <div className="text-3xl font-bold text-white dark:text-cyan-300 mb-2">
  //               {stats.expertSkills}
  //             </div>
  //             <div className="text-sm text-blue-100 dark:text-gray-300 font-medium uppercase tracking-wider">
  //               Expert Level
  //             </div>
  //           </div>
            
  //           <div className="bg-white/20 dark:bg-gray-800/40 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/10 dark:border-gray-700/50 hover:transform hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl">
  //             <div className="text-3xl font-bold text-white dark:text-cyan-300 mb-2">
  //               {stats.learningSkills}
  //             </div>
  //             <div className="text-sm text-blue-100 dark:text-gray-300 font-medium uppercase tracking-wider">
  //               In Progress
  //             </div>
  //           </div>
  //         </div>

  //         {/* Skills Section */}
  //         <div className="bg-white/10 dark:bg-gray-900/30 backdrop-blur-lg rounded-3xl p-8 border border-white/20 dark:border-gray-700/30">
  //           <h2 className="text-2xl font-semibold text-center text-white dark:text-gray-100 mb-8">
  //             My Skills
  //           </h2>
            
  //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  //             {skills.map((skill, index) => (
  //               <div
  //                 key={index}
  //                 className="bg-white/20 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/10 dark:border-gray-700/50 hover:transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl group"
  //               >
  //                 {/* Skill Header */}
  //                 <div className="flex justify-between items-start mb-5">
  //                   <div className="flex items-center gap-4">
  //                     <div className="text-4xl transform group-hover:scale-110 transition-transform duration-300">
  //                       {skill.icon}
  //                     </div>
  //                     <div className="text-white dark:text-gray-100 font-semibold text-lg">
  //                       {skill.name}
  //                     </div>
  //                   </div>
                    
  //                   <div className="flex gap-2">
  //                     <button
  //                       className={`p-2 rounded-full transition-all duration-300 ${
  //                         liked[index]
  //                           ? 'bg-green-500 text-white shadow-lg transform scale-110'
  //                           : 'bg-white/20 dark:bg-gray-700/50 text-white/70 hover:bg-green-500 hover:text-white hover:scale-105'
  //                       }`}
  //                       onClick={() => toggleLike(index)}
  //                     >
  //                       <AiFillLike size={16} />
  //                     </button>
                      
  //                     <button
  //                       className={`p-2 rounded-full transition-all duration-300 ${
  //                         hearted[index]
  //                           ? 'bg-red-500 text-white shadow-lg transform scale-110'
  //                           : 'bg-white/20 dark:bg-gray-700/50 text-white/70 hover:bg-red-500 hover:text-white hover:scale-105'
  //                       }`}
  //                       onClick={() => toggleHeart(index)}
  //                     >
  //                       <FaHeart size={16} />
  //                     </button>
                      
  //                     <button
  //                       className={`p-2 rounded-full transition-all duration-300 ${
  //                         disliked[index]
  //                           ? 'bg-red-600 text-white shadow-lg transform scale-110'
  //                           : 'bg-white/20 dark:bg-gray-700/50 text-white/70 hover:bg-red-600 hover:text-white hover:scale-105'
  //                       }`}
  //                       onClick={() => toggleDislike(index)}
  //                     >
  //                       <AiFillDislike size={16} />
  //                     </button>
  //                   </div>
  //                 </div>

  //                 {/* Progress Container */}
  //                 <div className="mb-4">
  //                   <div className="flex justify-between items-center mb-2">
  //                     <span className="text-sm text-blue-100 dark:text-gray-300 font-medium">
  //                       Proficiency
  //                     </span>
  //                     <span className="text-sm font-semibold text-white dark:text-cyan-300">
  //                       {skill.level}%
  //                     </span>
  //                   </div>
                    
  //                   <div className="bg-white/10 dark:bg-gray-700/30 h-2 rounded-full overflow-hidden">
  //                     <div
  //                       className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 dark:from-cyan-300 dark:to-teal-400 rounded-full transition-all duration-1000 relative overflow-hidden"
  //                       style={{ width: `${skill.level}%` }}
  //                     >
  //                       <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
  //                     </div>
  //                   </div>
  //                 </div>

  //                 {/* Skill Level Badge */}
  //                 <div className="text-center">
  //                   <span
  //                     className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
  //                       getProficiencyLevel(skill.level) === 'expert'
  //                         ? 'bg-purple-500/30 text-purple-200 dark:bg-purple-600/40 dark:text-purple-300'
  //                         : getProficiencyLevel(skill.level) === 'advanced'
  //                         ? 'bg-green-500/30 text-green-200 dark:bg-green-600/40 dark:text-green-300'
  //                         : getProficiencyLevel(skill.level) === 'intermediate'
  //                         ? 'bg-blue-500/30 text-blue-200 dark:bg-blue-600/40 dark:text-blue-300'
  //                         : 'bg-yellow-500/30 text-yellow-200 dark:bg-yellow-600/40 dark:text-yellow-300'
  //                     }`}
  //                   >
  //                     {getProficiencyLevel(skill.level)}
  //                   </span>
  //                 </div>
  //               </div>
  //             ))}
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //     </>
  //   );
  // }

  import React, { useState } from "react";
import {
  FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaPython,
  FaGitAlt, FaJava, FaGithub, FaHeart
} from "react-icons/fa";
import { SiMongodb, SiJavascript } from "react-icons/si";
import { AiFillLike, AiFillDislike } from "react-icons/ai";

export default function SkillsCard() {
  const skills = [
    { name: "React", icon: <FaReact color="#61DBFB" />, level: 90, proficiency: "expert" },
    { name: "JavaScript", icon: <SiJavascript color="#f7df1e" />, level: 85, proficiency: "advanced" },
    { name: "HTML5", icon: <FaHtml5 color="#e34c26" />, level: 95, proficiency: "expert" },
    { name: "CSS3", icon: <FaCss3Alt color="#264de4" />, level: 90, proficiency: "expert" },
    { name: "Node.js", icon: <FaNodeJs color="#68a063" />, level: 80, proficiency: "advanced" },
    { name: "MongoDB", icon: <SiMongodb color="#4DB33D" />, level: 75, proficiency: "intermediate" },
    { name: "Python", icon: <FaPython color="#3776AB" />, level: 70, proficiency: "intermediate" },
    { name: "Git", icon: <FaGitAlt color="#F1502F" />, level: 85, proficiency: "advanced" },
    { name: "Java", icon: <FaJava color="#007396" />, level: 85, proficiency: "advanced" },
    { name: "GitHub", icon: <FaGithub color="#181717" />, level: 90, proficiency: "expert" },
  ];

  const [hearted, setHearted] = useState(Array(skills.length).fill(false));
  const [liked, setLiked] = useState(Array(skills.length).fill(false));
  const [disliked, setDisliked] = useState(Array(skills.length).fill(false));

  const toggleHeart = (i) => {
    const updated = [...hearted];
    updated[i] = !updated[i];
    setHearted(updated);
  };

  const toggleLike = (i) => {
    const updatedLiked = [...liked];
    const updatedDisliked = [...disliked];
    updatedLiked[i] = !updatedLiked[i];
    if (updatedLiked[i]) updatedDisliked[i] = false;
    setLiked(updatedLiked);
    setDisliked(updatedDisliked);
  };

  const toggleDislike = (i) => {
    const updatedLiked = [...liked];
    const updatedDisliked = [...disliked];
    updatedDisliked[i] = !updatedDisliked[i];
    if (updatedDisliked[i]) updatedLiked[i] = false;
    setLiked(updatedLiked);
    setDisliked(updatedDisliked);
  };

  const getStats = () => {
    const totalSkills = skills.length;
    const avgProficiency = Math.round(skills.reduce((sum, s) => sum + s.level, 0) / totalSkills);
    const expertSkills = skills.filter(s => s.proficiency === 'expert').length;
    const learningSkills = skills.filter(s => ['beginner', 'intermediate'].includes(s.proficiency)).length;
    return { totalSkills, avgProficiency, expertSkills, learningSkills };
  };

  const getProficiencyLevel = (level) => {
    if (level >= 90) return 'expert';
    if (level >= 75) return 'advanced';
    if (level >= 60) return 'intermediate';
    return 'beginner';
  };

  const stats = getStats();

  return (
    <div className="h-screen w-full flex flex-col bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-600 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 overflow-y-auto">
      <div className="flex-1 w-full max-w-7xl mx-auto px-5 py-8">
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-blue-100 dark:from-cyan-300 dark:to-white bg-clip-text text-transparent">
            Skills Dashboard
          </h1>
        </div>

        {/* Stats */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          {[
            { label: "Total Skills", value: stats.totalSkills },
            { label: "Avg Proficiency", value: `${stats.avgProficiency}%` },
            { label: "Expert Level", value: stats.expertSkills },
            { label: "In Progress", value: stats.learningSkills }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white/20 dark:bg-gray-800/40 rounded-2xl p-6 text-center border border-white/10 dark:border-gray-700/50 hover:-translate-y-1 transition-all">
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm text-blue-100 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="bg-white/10 dark:bg-gray-900/30 rounded-3xl p-8 border border-white/20 dark:border-gray-700/30">
          <h2 className="text-2xl font-semibold text-center text-white mb-8">My Skills</h2>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white/20 dark:bg-gray-800/50 rounded-2xl p-6 border border-white/10 dark:border-gray-700/50 hover:-translate-y-2 transition-all flex flex-col justify-between">
                
                {/* Header */}
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{skill.icon}</div>
                    <div className="text-white font-semibold text-lg">{skill.name}</div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className={`p-2 rounded-full ${liked[index] ? 'bg-green-500 text-white scale-110' : 'bg-white/20 hover:bg-green-500 hover:text-white'}`}
                      onClick={() => toggleLike(index)}
                    >
                      <AiFillLike size={16} />
                    </button>
                    <button
                      className={`p-2 rounded-full ${hearted[index] ? 'bg-red-500 text-white scale-110' : 'bg-white/20 hover:bg-red-500 hover:text-white'}`}
                      onClick={() => toggleHeart(index)}
                    >
                      <FaHeart size={16} />
                    </button>
                    <button
                      className={`p-2 rounded-full ${disliked[index] ? 'bg-red-600 text-white scale-110' : 'bg-white/20 hover:bg-red-600 hover:text-white'}`}
                      onClick={() => toggleDislike(index)}
                    >
                      <AiFillDislike size={16} />
                    </button>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-blue-100">Proficiency</span>
                    <span className="text-sm font-semibold text-white">{skill.level}%</span>
                  </div>
                  <div className="bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" style={{ width: `${skill.level}%` }}></div>
                  </div>
                </div>

                {/* Badge */}
                <div className="text-center">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                      getProficiencyLevel(skill.level) === 'expert'
                        ? 'bg-purple-500/30 text-purple-200'
                        : getProficiencyLevel(skill.level) === 'advanced'
                        ? 'bg-green-500/30 text-green-200'
                        : getProficiencyLevel(skill.level) === 'intermediate'
                        ? 'bg-blue-500/30 text-blue-200'
                        : 'bg-yellow-500/30 text-yellow-200'
                    }`}
                  >
                    {getProficiencyLevel(skill.level)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
