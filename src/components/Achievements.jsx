import React, { useState, useEffect } from 'react';
import { Trophy, Flame, Award, Loader2, ExternalLink } from 'lucide-react';

function Achievements() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fallbackStats = {
    totalSolved: 131,
    easySolved: 41,
    mediumSolved: 75,
    hardSolved: 15,
    acceptanceRate: 88.89,
    ranking: 1279792,
  };

  useEffect(() => {
    fetch('https://leetcode-api-faisalshohag.vercel.app/Rithwik4014')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.totalSolved !== undefined) {
          const acSubs = data.matchedUserStats?.acSubmissionNum?.[0]?.submissions;
          const totalSubs = data.matchedUserStats?.totalSubmissionNum?.[0]?.submissions;
          const accRate = acSubs && totalSubs ? ((acSubs / totalSubs) * 100).toFixed(2) : 88.89;

          setStats({
            totalSolved: data.totalSolved,
            easySolved: data.easySolved,
            mediumSolved: data.mediumSolved,
            hardSolved: data.hardSolved,
            acceptanceRate: accRate,
            ranking: data.ranking,
          });
        } else {
          setStats(fallbackStats);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('LeetCode API failed, using fallback:', err);
        setStats(fallbackStats);
        setLoading(false);
      });
  }, []);

  return (
    <section id="achievements" className="section">
      <h2 className="section-title">
        <span className="text-gradient">Platform Stats</span>
      </h2>
      <div className="stats-stack">
        {/* LeetCode Card */}
        <div className="glass-panel stat-section-card animate-fade-up">
          <div className="stat-header">
            <div className="stat-logo-box" style={{ background: 'rgba(255, 161, 22, 0.1)', borderColor: 'rgba(255, 161, 22, 0.3)' }}>
              <img
                src="https://cdn.simpleicons.org/leetcode/FFA116"
                alt="LeetCode logo"
                width="32"
                height="32"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <h3 className="stat-title">LeetCode Live Stats</h3>
              <a
                href="https://leetcode.com/u/Rithwik4014/"
                target="_blank"
                rel="noopener noreferrer"
                className="stat-handle"
                style={{ color: '#FFA116' }}
              >
                @Rithwik4014 <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {loading ? (
            <div className="stat-loading" role="status" aria-label="Loading LeetCode statistics">
              <Loader2 size={40} className="spin-icon" style={{ color: '#FFA116' }} aria-hidden="true" />
            </div>
          ) : stats ? (
            <div className="stat-metrics-grid">
              <div className="glass-panel stat-metric-card" style={{ '--card-accent': '#F59E0B' }}>
                <Trophy size={28} color="#F59E0B" style={{ margin: '0 auto 1rem auto' }} aria-hidden="true" />
                <h4 className="stat-metric-value" style={{ color: '#F59E0B' }}>
                  {stats.totalSolved}
                </h4>
                <span className="stat-metric-label">Problems Solved</span>
              </div>

              <div className="glass-panel stat-metric-card" style={{ '--card-accent': '#10B981' }}>
                <Flame size={28} color="#10B981" style={{ margin: '0 auto 1.25rem auto' }} aria-hidden="true" />
                <div className="stat-difficulty-row">
                  <div>
                    <span className="stat-diff-num" style={{ color: '#10B981' }}>{stats.easySolved}</span>
                    <span className="stat-diff-label">Easy</span>
                  </div>
                  <div className="stat-divider" aria-hidden="true" />
                  <div>
                    <span className="stat-diff-num" style={{ color: '#F59E0B' }}>{stats.mediumSolved}</span>
                    <span className="stat-diff-label">Med</span>
                  </div>
                  <div className="stat-divider" aria-hidden="true" />
                  <div>
                    <span className="stat-diff-num" style={{ color: '#EF4444' }}>{stats.hardSolved}</span>
                    <span className="stat-diff-label">Hard</span>
                  </div>
                </div>
                <span className="stat-metric-label" style={{ display: 'block', marginTop: '1.25rem' }}>
                  Difficulty Breakdown
                </span>
              </div>

              <div className="glass-panel stat-metric-card" style={{ '--card-accent': '#FFA116' }}>
                <Award size={28} color="#FFA116" style={{ margin: '0 auto 1rem auto' }} aria-hidden="true" />
                <h4 className="stat-metric-value">{stats.acceptanceRate}%</h4>
                <span className="stat-metric-label">Acceptance Rate</span>
              </div>
            </div>
          ) : null}
        </div>

        {/* GeeksForGeeks Card */}
        <div className="glass-panel stat-section-card animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <div className="stat-header">
            <div className="stat-logo-box" style={{ background: 'rgba(47, 141, 70, 0.1)', borderColor: 'rgba(47, 141, 70, 0.3)' }}>
              <img
                src="https://cdn.simpleicons.org/geeksforgeeks/2F8D46"
                alt="GeeksforGeeks logo"
                width="32"
                height="32"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <h3 className="stat-title">GeeksforGeeks</h3>
              <a
                href="https://www.geeksforgeeks.org/profile/rithwik4014?tab=activity"
                target="_blank"
                rel="noopener noreferrer"
                className="stat-handle"
                style={{ color: '#2F8D46' }}
              >
                @rithwik4014 <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="stat-description">
            Regularly solving robust algorithmic and data structural challenges to hone my critical problem-solving skills across various topics.
          </p>

          <a
            href="https://www.geeksforgeeks.org/profile/rithwik4014?tab=activity"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel gfg-cta-card"
          >
            <h4 className="gfg-cta-title">
              View GFG Profile <ExternalLink size={20} color="#2F8D46" aria-hidden="true" />
            </h4>
            <span className="stat-metric-label">Explore my latest activity and solutions</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
