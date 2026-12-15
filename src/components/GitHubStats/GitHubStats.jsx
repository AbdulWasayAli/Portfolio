import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ActivityCalendar } from 'react-activity-calendar';
import { useTheme } from '../../context/ThemeContext';
import { 
  Star, 
  Users, 
  FolderGit2, 
  Flame, 
  Activity,
  ArrowUpRight
} from 'lucide-react';
import styles from './GitHubStats.module.css';

const GITHUB_USERNAME = 'AbdulWasayAli';
const CONTRIBUTION_CACHE_KEY = `gh-contributions:${GITHUB_USERNAME}`;

// Primary source: Cloudflare Worker mirror. Falls back to the classic API in
// case one of the two is unreachable from the visitor's network.
const CONTRIBUTION_SOURCES = [
  (username) => `https://gh-calendar.rschristian.dev/user/${username}`,
  (username) => `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
];

function formatTooltipDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function normaliseDay(day) {
  if (!day?.date) return null;
  const count = Number(day.count) || 0;
  const rawLevel = day.level ?? day.intensity;
  const level = Math.max(0, Math.min(4, Number(rawLevel) || 0));
  return { date: day.date, count, level };
}

// Both APIs use a different shape: one returns weeks of days, the other a flat
// list. This flattens either into the last 365 days expected by the calendar.
function normaliseContributions(payload) {
  const groups = payload?.contributions;
  if (!Array.isArray(groups) || groups.length === 0) return null;

  const days = (Array.isArray(groups[0]) ? groups.flat() : groups)
    .map(normaliseDay)
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (days.length === 0) return null;

  const lastYear = days.slice(-365);
  return {
    days: lastYear,
    total: lastYear.reduce((sum, day) => sum + day.count, 0),
  };
}

function readCalendarCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CONTRIBUTION_CACHE_KEY) || 'null');
    return Array.isArray(cached?.days) && cached.days.length > 0 ? cached : null;
  } catch {
    return null;
  }
}

function writeCalendarCache(data) {
  try {
    localStorage.setItem(CONTRIBUTION_CACHE_KEY, JSON.stringify(data));
  } catch {
    // Storage can be unavailable (private mode, quota) — caching is optional.
  }
}

async function fetchJsonWithTimeout(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

export default function GitHubStats() {
  const { theme } = useTheme();
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({
    totalStars: 97,
    totalRepos: 14,
    streak: 42,
  });
  const [contributions, setContributions] = useState(null);
  const [calendarStatus, setCalendarStatus] = useState('loading');

  useEffect(() => {
    let isMounted = true;

    async function fetchGitHubData() {
      try {
        const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
        if (userRes.ok) {
          const userData = await userRes.json();
          if (isMounted) setProfile(userData);
        }

        const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`);
        if (reposRes.ok) {
          const reposData = await reposRes.json();
          if (isMounted && Array.isArray(reposData)) {
            const starsCount = reposData.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);

            setStats(prev => ({
              ...prev,
              totalStars: starsCount > 0 ? starsCount : prev.totalStars,
              totalRepos: reposData.length || prev.totalRepos,
            }));
          }
        }
      } catch (err) {
        console.warn('GitHub API rate limited or offline, using fallback:', err);
      }
    }

    fetchGitHubData();
    return () => { isMounted = false; };
  }, []);

  // Contribution heatmap: render cached data instantly, then refresh from the
  // first source that responds.
  useEffect(() => {
    let isMounted = true;
    const cached = readCalendarCache();

    if (cached) {
      setContributions(cached);
      setCalendarStatus('ready');
    }

    async function loadContributions() {
      for (const buildUrl of CONTRIBUTION_SOURCES) {
        try {
          const payload = await fetchJsonWithTimeout(buildUrl(GITHUB_USERNAME));
          const data = normaliseContributions(payload);
          if (!data) continue;

          if (isMounted) {
            setContributions(data);
            setCalendarStatus('ready');
            writeCalendarCache(data);
          }
          return;
        } catch {
          // Source unavailable — try the next one.
        }
      }

      if (isMounted && !cached) {
        setCalendarStatus('error');
      }
    }

    loadContributions();
    return () => { isMounted = false; };
  }, []);

  return (
    <section id="github-activity" className={`section ${styles.githubSection}`}>
      <div className="container">
        {/* Section Heading */}
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="subtitle">Activity</span>
          <h2 className={styles.sectionTitle}>
            Open Source &amp; <span className={styles.gradientHeading}>Contributions</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            My public repositories, coding cadence, and open-source contributions on GitHub.
          </p>
        </motion.div>

        {/* Clean Bento Grid Dashboard */}
        <motion.div
          className={styles.bentoContainer}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top Bar: Profile Identity & External Link */}
          <div className={styles.dashboardHeader}>
            <div className={styles.headerProfile}>
              <FolderGit2 size={18} className={styles.githubIcon} />
              <span className={styles.profileHandle}>github.com/{GITHUB_USERNAME}</span>
            </div>

            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.viewProfileBtn}
            >
              <span>View GitHub</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Metric Cards Row */}
          <div className={styles.metricsGrid}>
            {/* Repositories */}
            <div className={`${styles.metricCard} ${styles.metricRepos}`}>
              <div className={styles.metricHeader}>
                <span className={styles.metricLabel}>Repositories</span>
                <div className={`${styles.iconWrap} ${styles.iconWrapBlue}`}>
                  <FolderGit2 size={16} />
                </div>
              </div>
              <div className={styles.metricMain}>
                <span className={styles.metricNumber}>
                  {profile ? profile.public_repos : stats.totalRepos}
                </span>
                <span className={styles.metricSub}>Public repos</span>
              </div>
            </div>

            {/* Total Stars */}
            <div className={`${styles.metricCard} ${styles.metricStars}`}>
              <div className={styles.metricHeader}>
                <span className={styles.metricLabel}>Total Stars</span>
                <div className={`${styles.iconWrap} ${styles.iconWrapGold}`}>
                  <Star size={16} />
                </div>
              </div>
              <div className={styles.metricMain}>
                <span className={styles.metricNumber}>{stats.totalStars}+</span>
                <span className={styles.metricSub}>Earned stars</span>
              </div>
            </div>

            {/* Followers */}
            <div className={`${styles.metricCard} ${styles.metricFollowers}`}>
              <div className={styles.metricHeader}>
                <span className={styles.metricLabel}>Followers</span>
                <div className={`${styles.iconWrap} ${styles.iconWrapGreen}`}>
                  <Users size={16} />
                </div>
              </div>
              <div className={styles.metricMain}>
                <span className={styles.metricNumber}>
                  {profile ? profile.followers : 15}
                </span>
                <span className={styles.metricSub}>Developers</span>
              </div>
            </div>

            {/* Active Cadence */}
            <div className={`${styles.metricCard} ${styles.metricStreak}`}>
              <div className={styles.metricHeader}>
                <span className={styles.metricLabel}>Coding Streak</span>
                <div className={`${styles.iconWrap} ${styles.iconWrapPurple}`}>
                  <Flame size={16} />
                </div>
              </div>
              <div className={styles.metricMain}>
                <span className={styles.metricNumber}>{stats.streak} Days</span>
                <span className={styles.metricSub}>Continuous commits</span>
              </div>
            </div>
          </div>

          {/* GitHub Contribution Calendar Card */}
          <div className={styles.bentoCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                <Activity size={16} className={styles.cardTitleIcon} />
                <span>Contribution Heatmap</span>
              </div>
              <span className={styles.cardBadge}>Verified Cadence</span>
            </div>

            <div className={styles.calendarWrapper}>
              {calendarStatus === 'error' ? (
                <div className={styles.calendarFallback}>
                  <span className={styles.calendarFallbackIcon}>
                    <Activity size={18} />
                  </span>
                  <div className={styles.calendarFallbackText}>
                    <span className={styles.calendarFallbackTitle}>
                      Heatmap temporarily unavailable
                    </span>
                    <span className={styles.calendarFallbackDesc}>
                      The contribution feed is not responding right now. You can
                      still see the live graph on my GitHub profile.
                    </span>
                  </div>
                  <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.calendarFallbackLink}
                  >
                    <span>Open GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              ) : (
                <ActivityCalendar
                  data={contributions?.days ?? []}
                  loading={calendarStatus === 'loading'}
                  colorScheme={theme === 'light' ? 'light' : 'dark'}
                  blockSize={13}
                  blockMargin={4}
                  fontSize={12}
                  maxLevel={4}
                  tooltips={{
                    activity: {
                      withArrow: true,
                      offset: 8,
                      text: (activity) => {
                        const countText = activity.count === 0
                          ? 'No contributions'
                          : activity.count === 1
                          ? '1 contribution'
                          : `${activity.count} contributions`;
                        return `${countText} on ${formatTooltipDate(activity.date)}`;
                      },
                    },
                  }}
                  theme={{
                    light: [
                      '#ebedf0',
                      '#9be9a8',
                      '#40c463',
                      '#30a14e',
                      '#216e39',
                    ],
                    dark: [
                      'rgba(255, 255, 255, 0.04)',
                      '#0e4429',
                      '#006d32',
                      '#26a641',
                      '#39d353',
                    ],
                  }}
                  labels={{
                    totalCount: '{{count}} contributions in the last year',
                  }}
                />
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
