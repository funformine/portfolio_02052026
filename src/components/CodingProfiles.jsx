import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiLeetcode, SiGeeksforgeeks, SiCodechef, SiHackerrank } from 'react-icons/si';
import { FaCss3Alt, FaLaptopCode, FaCode, FaExternalLinkAlt } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const profiles = [
  { name: 'LeetCode', icon: SiLeetcode, color: '#FFA116', stats: '500+ Problems Solved', link: 'https://leetcode.com/u/Thanush_sekar_2004/' },
  { name: 'GeeksForGeeks', icon: SiGeeksforgeeks, color: '#2F8D46', stats: 'Institute Rank: 1', link: 'https://www.geeksforgeeks.org/profile/thanush_s_2004?tab=overview' },
  { name: 'CodeChef', icon: SiCodechef, color: '#5B4638', stats: '4 Star Coder', link: 'https://www.codechef.com/users/thanush_2004' },
  { name: 'HackerRank', icon: SiHackerrank, color: '#00EA64', stats: '5 Star Problem Solving', link: 'https://www.hackerrank.com/profile/thanushssekar201' },
  { name: 'SkillRack', icon: FaCode, color: 'var(--color-ruby)', stats: 'Gold Medalist', link: 'http://www.skillrack.com/profile/400565/860baabc2530c9638149344d948615df26d53672' },
  { name: 'CSS Battle', icon: FaCss3Alt, color: '#F8B400', stats: 'Global Top 1%', link: 'https://cssbattle.dev/player/thanos_2004' },
  { name: 'CascadeDemo', icon: FaLaptopCode, color: 'var(--color-light-rose)', stats: 'Platform Creator', link: '#' }, // User will replace with their logo
];

export default function CodingProfiles() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.profile-card');

      gsap.fromTo(cards,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-ruby/20">
      <div className="mb-16">
        <h2 className="text-4xl md:text-6xl font-mono font-bold text-ruby mb-6 uppercase tracking-wider drop-shadow-[0_0_10px_rgba(217,4,43,0.5)]">
          <span className="text-white mr-4">03.</span> Combat Records
        </h2>
        <div className="h-px w-full bg-gradient-to-r from-ruby via-blood-red to-transparent mb-8"></div>
        <p className="text-gray-400 max-w-3xl text-lg font-sans leading-relaxed border-l-4 border-ruby pl-4">
          "Talk is cheap. Show me the code." - A showcase of algorithmic warfare, competitive programming ranks, and frontend battle statistics across elite platforms.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {profiles.map((profile, i) => {
          const Icon = profile.icon;
          return (
            <a
              key={i}
              href={profile.link}
              target={profile.link !== '#' ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className="profile-card glass flex items-center justify-between p-6 rounded-xl relative overflow-hidden group cursor-pointer block"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                style={{ backgroundColor: profile.color }}
              ></div>

              <div className="flex items-center gap-6 relative z-10">
                <div
                  className="w-14 h-14 rounded bg-surface-2 border border-white/5 flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform group-hover:border-ruby/30"
                >
                  <Icon size={28} style={{ color: profile.color }} />
                </div>
                <div>
                  <h3 className="font-mono text-xl text-white font-bold group-hover:text-ruby transition-colors">
                    {profile.name}
                  </h3>
                  <p className="text-sm font-sans text-gray-400 mt-1">
                    {profile.stats}
                  </p>
                </div>
              </div>

              <FaExternalLinkAlt className="text-gray-600 group-hover:text-ruby relative z-10 transition-colors" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
