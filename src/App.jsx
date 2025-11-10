import { useEffect, useState } from "react";
import { getDatabase, ref, update, onValue, set } from "firebase/database"; // ✅ added set
import { app } from "./firebase";

const db = getDatabase(app);

function App() {
  const players = [
    { name: "Andraz Mode", url: "https://x.com/m00des", img: "/andraz.jpg" },
    { name: "Meg", url: "https://x.com/meg_thorpe_", img: "/meg.jpg" },
    { name: "Rains", url: "https://x.com/r_rainss", img: "/rains.jpg" },
    { name: "PukeRainbow", url: "https://x.com/pukerrainbrow", img: "/pukerainbow.jpg" },
    { name: "Whatever Man", url: "https://x.com/what3verman", img: "/whateverman.jpg" },
    { name: "Xero", url: "https://x.com/xerocooleth", img: "/xero.jpg" },
    { name: "Leafswan", url: "https://x.com/leaf_swan", img: "/leafswan.jpg" },
    { name: "Jampzey", url: "https://x.com/jampzey", img: "/jampzey.jpg" },
    { name: "Waleswoosh", url: "https://x.com/waleswoosh", img: "/waleswoosh.jpg" },
    { name: "Mad Vincent", url: "https://x.com/madvincent666", img: "/madvincent.jpg" },
    { name: "Munch", url: "https://x.com/munchprmr", img: "/munch.jpg" },
    { name: "Skyline", url: "https://x.com/skylineeth", img: "/skyline.jpg" },
    { name: "FfV", url: "https://x.com/ffvv1211", img: "/ffv.jpg" },
    { name: "Jack", url: "https://x.com/jack55750", img: "/jack.jpg" },
    { name: "S4mmy", url: "https://x.com/s4mmyeth", img: "/s4mmy.jpg" },
    { name: "0xTochi", url: "https://x.com/oxtochi", img: "/tochi.jpg" },
    { name: "Hokage", url: "https://x.com/73lv_", img: "/hokage.jpg" },
    { name: "Digi", url: "https://x.com/crouserrr", img: "/digi.jpg" },
    { name: "Pampa", url: "https://x.com/itspampaa", img: "/pampa.jpg" },
    { name: "Xeus The Great", url: "https://x.com/samuelxeus", img: "/xeusthegreat.jpg" },
    { name: "Frisk", url: "https://x.com/0xfrisk?s=21", img: "/frisk.jpg" },
    { name: "Andrew Forte", url: "https://x.com/andrewaskshow", img: "/andrew-forte.jpg" },
    { name: "Jeremy", url: "https://x.com/Jeremybtc", img: "/jeremy.jpg" },
    { name: "Abhi", url: "https://x.com/0xabhip", img: "/abhi.jpg" },
    { name: "Ola Elixir", url: "https.com/thegreatola", img: "/ola.jpg" },
    { name: "Kook", url: "https://x.com/kookcapitalllc", img: "/kook.jpg" },
    { name: "Chill Pill", url: "https://x.com/ripchillpill", img: "/chillpill.jpg" },
    { name: "Banditxbt", url: "https://x.com/banditxbt", img: "/banditxbt.jpg" }
  ];

  const [intro, setIntro] = useState(true);
  const [index, setIndex] = useState(0);
  const [votes, setVotes] = useState({});
  const [finished, setFinished] = useState(false);

  const profile = players[index];

  // Get leaderboard from Firebase
  useEffect(() => {
    const leaderboardRef = ref(db, "leaderboard");

    return onValue(leaderboardRef, (snapshot) => {
      const data = snapshot.val() || {};
      setVotes(data);
    });
  }, []);

  function vote(isBald) {
    if (!isBald) {
      advance();
      return;
    }
    const currentCount = votes[profile.name] || 0;
    const newCount = currentCount + 1;

    update(ref(db, "leaderboard"), {
      [profile.name]: newCount
    });

    advance();
  }

  function advance() {
    const next = index + 1;
    if (next >= players.length) {
      setFinished(true);
    } else {
      setIndex(next);
    }
  }

  function resetGame() {
    setIndex(0);
    setFinished(false);
  }

  // ✅ FIXED: fully clears Firebase
  function resetLeaderboard() {
    set(ref(db, "leaderboard"), {}); // fully clears leaderboard
    resetGame();
  }

  // ✅ INTRO SCREEN
  if (intro) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-200 text-gray-900">
        <h1 className="text-5xl font-extrabold mb-6">THE BALD OLYMPICS</h1>

        <button
          onClick={() => setIntro(false)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-8 py-4 rounded-full shadow-lg text-2xl"
        >
          START
        </button>
      </div>
    );
  }

  // ✅ FINAL LEADERBOARD
  if (finished) {
    const leaderboard = Object.entries(votes)
      .filter(([_, c]) => c > 0)
      .sort((a, b) => b[1] - a[1]);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-200 text-gray-900 p-8">
        <h1 className="text-4xl font-extrabold mb-6">🏆 Bald Olympics Leaderboard</h1>

        <ul className="space-y-4 max-w-md w-full">
          {leaderboard.map(([name, count], idx) => (
            <li key={name} className="flex justify-between bg-yellow-100 p-4 rounded-lg shadow-md">
              <span>{idx + 1}. {name}</span>
              <span className="font-bold">{count} votes</span>
            </li>
          ))}
        </ul>

        {leaderboard.length === 0 && <p>No bald votes yet 😅</p>}

        <div className="flex gap-4 mt-6">
          <button
            onClick={resetGame}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-full shadow-md"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // ✅ VOTING SCREEN WITH HIDDEN RESET BUTTON
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-200 text-gray-900 text-center p-8">

      {/* ✅ HIDDEN RESET BUTTON */}
      <button
        style={{ opacity: 0, position: "absolute", top: 0, left: 0 }}
        onClick={resetLeaderboard}
      >
        reset
      </button>

      <h1 className="text-4xl font-extrabold mb-4">The Bald Olympics</h1>

      <img
        src={profile.img}
        alt={profile.name}
        className="w-48 h-48 mx-auto rounded-full object-cover mb-4 shadow-lg"
      />

      <h2 className="text-2xl font-semibold mb-2">{profile.name}</h2>
      <p className="mb-6">
        <a
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          View Profile
        </a>
      </p>

      <div className="space-x-4">
        <button
          onClick={() => vote(true)}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-full shadow-md transition"
        >
          Yes, Bald 🧑‍🦲
        </button>
        <button
          onClick={() => vote(false)}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-full shadow-md transition"
        >
          No 🙅‍♂️
        </button>
      </div>
    </div>
  );
}

export default App;
