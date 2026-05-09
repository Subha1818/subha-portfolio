import { useEffect, useState } from "react";
import { Star, GitFork, BookOpen, Activity, Code } from "lucide-react";
import { FaGithub } from "react-icons/fa";

function GithubActivity() {
  const [data, setData] = useState({
    contributions: null,
    stats: null,
    repos: null,
    loading: true,
    error: false
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const username = "Subha1818";

        // Fetch Contributions
        const contRes = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}`);
        const contData = await contRes.json();

        // Fetch User Stats
        const statsRes = await fetch(`https://api.github.com/users/${username}`);
        const statsData = await statsRes.json();

        // Fetch Repos (fetch all to calculate total stars, but we only display 3 recent)
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
        const reposData = await reposRes.json();

        const totalStars = reposData.reduce((acc, repo) => acc + repo.stargazers_count, 0);

        // Get 3 most recently updated repos
        const sortedRepos = [...reposData].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at)).slice(0, 3);

        setData({
          contributions: contData,
          stats: { ...statsData, totalStars },
          repos: sortedRepos,
          loading: false,
          error: false
        });
      } catch (err) {
        console.error("Failed to fetch GitHub data:", err);
        setData(prev => ({ ...prev, loading: false, error: true }));
      }
    };

    fetchData();
  }, []);

  // Helper to render heatmap grid
  const renderHeatmap = () => {
    if (!data.contributions) return null;

    // We want the last 365 days approximately (last 52 weeks)
    const today = new Date();
    const oneYearAgo = new Date(today);
    oneYearAgo.setFullYear(today.getFullYear() - 1);

    const recentDays = data.contributions.contributions.filter(d => new Date(d.date) >= oneYearAgo);

    // Calculate total contributions in the last year
    const yearlyContributions = recentDays.reduce((acc, day) => acc + day.count, 0);

    // Get color based on level (0-4 usually)
    const getColor = (level) => {
      switch (level) {
        case 1: return "bg-cyberGreen/20";
        case 2: return "bg-cyberGreen/40";
        case 3: return "bg-cyberGreen/70";
        case 4: return "bg-cyberGreen";
        default: return "bg-cyberBlack/40 border border-white/5";
      }
    };

    return (
      <div className="bg-cyberPanel border border-cyberGreen/20 rounded-2xl p-6 md:p-8 flex flex-col w-full overflow-hidden relative">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold font-['Syne'] text-white flex items-center gap-2">
            <Activity size={20} className="text-cyberGreen" /> Contribution Activity
          </h3>
          <span className="text-sm font-mono text-cyberGreen/80">{yearlyContributions} commits this year</span>
        </div>

        {/* Simple Heatmap Grid - horizontal scroll if needed */}
        <div className="w-full overflow-x-auto pb-2 custom-scrollbar">
          <div className="flex gap-1 min-w-max">
            {/* Group into columns of 7 days */}
            {Array.from({ length: Math.ceil(recentDays.length / 7) }).map((_, colIndex) => (
              <div key={colIndex} className="flex flex-col gap-1">
                {recentDays.slice(colIndex * 7, (colIndex + 1) * 7).map((day, dayIndex) => (
                  <div
                    key={day.date}
                    className={`w-3 h-3 md:w-4 md:h-4 rounded-[2px] ${getColor(day.level)} hover:scale-125 transition-transform cursor-crosshair group relative`}
                    title={`${day.count} contributions on ${day.date}`}
                  ></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="py-20 px-6 max-w-5xl mx-auto text-cyberText relative z-10 w-full">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 relative z-20">
        <h2 className="text-3xl md:text-4xl font-bold text-cyberText uppercase tracking-widest font-mono">
          <span className="text-cyberGreen mr-2">/</span>GITHUB_ACTIVITY
        </h2>
      </div>

      {data.loading ? (
        <div className="w-full h-64 border border-cyberGreen/20 rounded-2xl flex items-center justify-center bg-cyberPanel animate-pulse">
          <p className="font-mono text-cyberGreen">Fetching live data...</p>
        </div>
      ) : data.error ? (
        <div className="w-full h-32 border border-red-500/30 rounded-2xl flex items-center justify-center bg-red-500/5 text-red-400 font-mono">
          [ERROR] Rate limited by GitHub API or Network Issue.
        </div>
      ) : (
        <div className="flex flex-col gap-8 w-full">

          {/* STATS ROW */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <div className="bg-cyberPanel border border-cyberGreen/20 rounded-2xl p-6 flex items-center gap-4 hover:border-cyberGreen/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-cyberGreen/10 flex items-center justify-center text-cyberGreen">
                <BookOpen size={24} />
              </div>
              <div>
                <p className="text-sm font-mono text-white/50 uppercase tracking-wider">Public Repos</p>
                <p className="text-3xl font-bold text-white font-['Syne']">{data.stats.public_repos}</p>
              </div>
            </div>

            <div className="bg-cyberPanel border border-cyberGreen/20 rounded-2xl p-6 flex items-center gap-4 hover:border-cyberGreen/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-[#febc2e]/10 flex items-center justify-center text-[#febc2e]">
                <Star size={24} />
              </div>
              <div>
                <p className="text-sm font-mono text-white/50 uppercase tracking-wider">Total Stars</p>
                <p className="text-3xl font-bold text-white font-['Syne']">{data.stats.totalStars}</p>
              </div>
            </div>

            <div className="bg-cyberPanel border border-cyberGreen/20 rounded-2xl p-6 flex items-center gap-4 hover:border-cyberGreen/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-[#28c840]/10 flex items-center justify-center text-[#28c840]">
                <Code size={24} />
              </div>
              <div>
                <p className="text-sm font-mono text-white/50 uppercase tracking-wider">Followers</p>
                <p className="text-3xl font-bold text-white font-['Syne']">{data.stats.followers}</p>
              </div>
            </div>
          </div>

          {/* HEATMAP */}
          {renderHeatmap()}

          {/* RECENT REPOS */}

          {/* <div>
            <h3 className="text-2xl font-bold font-mono text-cyberText mb-6 mt-4 tracking-widest uppercase">
              <span className="text-cyberGreen mr-2">/</span>Recent_Repos
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {data.repos && data.repos.map(repo => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyberPanel border border-cyberGreen/20 rounded-xl p-5 hover:border-cyberGreen hover:-translate-y-1 transition-all group flex flex-col h-full"
                >
                  <h4 className="text-lg font-bold text-cyberGreen font-mono mb-2 truncate group-hover:text-white transition-colors">
                    {repo.name}
                  </h4>
                  <p className="text-sm text-white/60 mb-4 line-clamp-2 flex-grow">
                    {repo.description || "No description provided."}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-mono text-white/40 mt-auto">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-cyberGreen"></span>
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star size={12} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div> */}

        </div>
      )}
    </section>
  );
}

export default GithubActivity;
