import { useState, useEffect } from "react";
import Card from "./components/Card";
import { useLang } from "./context/LangContext";
import cartoonSpring from "./assets/cartoon-spring.png";
import cartoonSummer from "./assets/cartoon-summer.png";
import cartoonWinter from "./assets/cartoon-winter.png";
import cartoonFall from "./assets/cartoon-guy.png";
import cartoonFall1 from "./assets/cartoon-fall1.png";
import cartoonRain from "./assets/cartoon-rain.png";
import cartoonSnow from "./assets/cartoon-snow.png";
import reactIcon from "./assets/react.svg";
import firebaseIcon from "./assets/firebase.svg";
import tsIcon from "./assets/ts.png";
import nodejsIcon from "./assets/nodejs.svg";
import swiftIcon from "./assets/swift.png";
import tailwindIcon from "./assets/tailwindcss.svg";
import claudeIcon from "./assets/claude.svg";
import phoneIcon from "./assets/smartphone.png";
import folderIcon from "./assets/folder.png";
import penIcon from "./assets/pen.png";
import ContactIcon from "./components/ContactIcons";

const t = {
  en: {
    hi: "Hi, I'm",
    name: "Yahui Xu",
    title: "Full stack developer",
    download: "View Resume",
    description: (
      <>
        Crafting exceptional web and mobile experiences with{" "}
        <span className="text-green-500 text-xl">Next.js</span>,{" "}
        <span className="text-purple-400 text-xl">React</span>,{" "}
        <span className="text-red-400 text-xl">TypeScript</span> and{" "}
        <span className="text-yellow-400 text-xl">Swift</span>{" "}
      </>
    ),
    cards: ["AI Driven Dev", "Cross Platform", "10+ Projects", "UI/UX Mindset"],
    weatherCity: "Vancouver, BC",
  },
  zh: {
    hi: "你好，我是",
    name: "许亚辉",
    title: "全栈开发者",
    download: "查看简历",
    description: (
      <>
        专注于使用 <span className="text-green-500 text-xl">Next.js</span>、{" "}
        <span className="text-purple-400 text-xl">React</span>、{" "}
        <span className="text-red-400 text-xl">TypeScript</span> 和{" "}
        <span className="text-yellow-400 text-xl">Swift</span> 构建优质的 Web
        与移动端体验
      </>
    ),
    cards: ["AI 驱动开发", "跨平台应用", "10+ 项目", "UI/UX 思维"],
    weatherCity: "温哥华, 不列颠哥伦比亚省",
  },
};

const cardIcons = [claudeIcon, phoneIcon, folderIcon, penIcon];

const cartoons = {
  spring: cartoonSpring,
  summer: cartoonSummer,
  winter: cartoonWinter,
  fall: cartoonFall,
  fall1: cartoonFall1,
  rain: cartoonRain,
  snow: cartoonSnow,
};
type CartoonKey = keyof typeof cartoons;

// 上次的天气结果缓存起来，刷新时直接显示，不再先闪一下默认形象
const WEATHER_CACHE_KEY = "hero-cartoon";
const readCachedCartoon = (): CartoonKey | null => {
  try {
    const saved = localStorage.getItem(WEATHER_CACHE_KEY);
    return saved && saved in cartoons ? (saved as CartoonKey) : null;
  } catch {
    return null;
  }
};

const Intro = () => {
  const lang = useLang();
  const text = t[lang];
  // null = 还没拿到天气结果，此时人物保持隐藏（占位但不可见）
  const [weatherKey, setWeatherKey] = useState<CartoonKey | null>(readCachedCartoon);
  const [imgLoaded, setImgLoaded] = useState(false);

  const setWeatherImg = (key: CartoonKey) => {
    setWeatherKey(key);
    try {
      localStorage.setItem(WEATHER_CACHE_KEY, key);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    const fetchWeather = async () => {
      const currentMonth = new Date().getMonth() + 1;

      const getFallbackSeasonImg = (): CartoonKey => {
        if (currentMonth >= 3 && currentMonth <= 5) return "spring";
        if (currentMonth >= 6 && currentMonth <= 8) return "summer";
        if (currentMonth >= 9 && currentMonth <= 11) return "fall";
        return "winter";
      };

      try {
        const API_KEY = (import.meta.env as any).VITE_WEATHER_API_KEY;
        const city = "Vancouver";
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`,
        );

        if (!response.ok) throw new Error("Weather API error");

        const data = await response.json();
        const temp = data.main.temp;
        const condition = data.weather[0].main;

        if (["Rain", "Drizzle", "Thunderstorm"].includes(condition)) {
          setWeatherImg("rain");
        } else if (condition === "Snow") {
          setWeatherImg("snow");
        } else if (temp <= 5) {
          setWeatherImg("winter");
        } else if (temp <= 10) {
          setWeatherImg("fall1");
        } else if (temp <= 15) {
          setWeatherImg("fall");
        } else if (temp <= 20) {
          setWeatherImg("spring");
        } else {
          setWeatherImg("summer");
        }
      } catch (error) {
        console.error("Using fallback season logic:", error);
        setWeatherImg(getFallbackSeasonImg());
      }
    };

    fetchWeather();
  }, []);

  return (
    <div
      style={{
        // 夜空底色：偏蓝的深靛蓝 → 近黑，和全站苹果蓝主色同一色系
        background: "linear-gradient(to bottom, #121a3d, #0b0f26 55%, #070812)",
      }}
      className="relative m-auto max-w-270 rounded-2xl w-full flex items-center"
    >
      {/* 极光层：靛蓝 + 苹果蓝两团模糊光斑缓慢漂移，整体裁在圆角内 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
        <div className="aurora-blob absolute -top-24 -left-16 w-[28rem] h-[28rem] rounded-full bg-indigo-600/40" />
        <div className="aurora-blob aurora-blob--2 absolute top-10 right-0 w-[26rem] h-[26rem] rounded-full bg-blue-500/30" />
      </div>

      <div className="relative z-10">
        <div className="p-8 text-center">
          <p className="text-slate-400 sm:text-2xl">{text.hi}</p>
          <h1 className="p-2 sm:text-8xl text-5xl font-semibold text-white tracking-tight">
            {text.name}
          </h1>
          <h2 className="p-2 sm:text-4xl text-2xl font-semibold text-slate-300 tracking-tight">
            {text.title}
          </h2>

          <p className="p-2 text-slate-400">{text.description}</p>

          <div className="mt-4">
            <a
              href={
                lang === "en" ? "/yahui_resume.pdf" : "/许亚辉简历.pdf"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              {text.download}
            </a>
            <div className="mt-5">
              <ContactIcon disableDarkMode={true} />
            </div>
          </div>

        </div>

        <div className="p-8 flex gap-3 justify-center flex-wrap sm:flex-nowrap">
          {cardIcons.map((icon, i) => (
            <Card key={i} iconUrl={icon} descrp={text.cards[i]} iconClassName={i === 0 ? "brightness-0 invert" : ""} />
          ))}
        </div>
      </div>

      <div className="md:block hidden self-end">
        {/* 结果出来之前用透明占位撑住尺寸，避免布局跳动；图片加载完再淡入 */}
        {weatherKey ? (
          <img
            key={weatherKey}
            src={cartoons[weatherKey]}
            alt=""
            onLoad={() => setImgLoaded(true)}
            className={`relative z-30 w-150 rounded-r-2xl transition-opacity duration-500 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : (
          <div aria-hidden className="relative z-30 w-150 aspect-[800/1201]" />
        )}
        <div className="absolute bottom-4 right-4 z-40 flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium text-white bg-black/40 backdrop-blur-sm border border-white/20">
          <div className="relative -left-1 flex items-center justify-center w-4 h-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60 [animation-duration:2.5s]" />
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-40 [animation-duration:2.5s] [animation-delay:1.2s]" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-green-400" />
          </div>
          {text.weatherCity}
        </div>
        <img
          src={reactIcon}
          alt=""
          className="z-60 hidden sm:block w-20 absolute top-8 right-25 blur-[2px]"
        />
        <img
          src={firebaseIcon}
          alt=""
          className="z-61 hidden sm:block w-15 absolute -top-10 right-5 rotate-30 blur-[2px]"
        />
        <img
          src={tsIcon}
          alt=""
          className="z-62 hidden sm:block w-20 absolute -top-15 right-50 -rotate-20 blur-[1px]"
        />
        <img
          src={nodejsIcon}
          alt=""
          className="z-66 hidden sm:block w-30 absolute top-55 right-2 rotate-320 blur-[2px]"
        />
        <img
          src={swiftIcon}
          alt=""
          className="z-64 hidden sm:block w-15 absolute top-30 right-8 rotate-10 blur-[1px]"
        />
        <img
          src={tailwindIcon}
          alt=""
          className="z-65 hidden sm:block w-20 absolute top-45 right-25 -rotate-20 blur-[2px]"
        />
      </div>
    </div>
  );
};

export default Intro;