import { useCallback, useEffect, useRef, useState } from 'react';

/* ============================
   DATA
   ============================ */

const analyses = [
  {
    title: 'Voice Out of the Whirlwind (Job 38)',
    author: 'The Book of Job',
    lens: 'Philosophical',
    image: 'whirlwind.jpg',
    analysis: 'Job 38 reminds me that people cannot understand or control everything in the world. When God speaks out of the whirlwind, it puts human knowledge and pride into perspective by asking questions about the foundations of the earth, the constellations in the heavens, and the boundaries of the sea. Job had spent chapters demanding an explanation for his suffering, but instead of receiving an analytical answer, he was confronted with the sheer mystery and grandeur of the universe. As a Computer Science student, I know that even advanced software and artificial intelligence are small compared with the immense forces of nature. When working on projects like flood monitoring, evacuation modeling, or environmental forecasting, I realize that technology cannot completely conquer nature; it can only help us observe, prepare, and respond. This passage teaches me to stay humble, acknowledge the limits of what I know, and build technology that serves people and respects the world around us. It reminds me that certainty is often an illusion, and intellectual humility is the first step toward genuine wisdom.',
    pullQuote: 'Even advanced software and AI are small compared with the forces of nature.',
  },
  {
    title: 'The Panchatantra',
    author: 'Traditionally attributed to Vishnu Sharma',
    lens: 'Practical and moral',
    image: 'panchatantra.jpg',
    analysis: 'The fables show how clever thinking, practical wisdom, and understanding human motives can help solve seemingly impossible problems. Vishnu Sharma originally designed these stories to educate young princes on governance, diplomacy, and survival through relatable animal allegories. The characters often find themselves outmatched in strength or facing powerful predators, yet they survive and win through strategy, patience, teamwork, and quick wit. In software engineering, writing code is only one part of the work. We also need to understand people, think through choices, and consider the long-term results of our decisions. Brute force solutions often create more bugs and technical debt, whereas a thoughtful plan can be better than using force. In team projects and open-source collaborations, understanding who you can trust, discerning genuine intentions, and communicating effectively are just as important as technical syntax. These stories demonstrate that wisdom and careful diplomacy are always more effective than stubborn persistence or arrogance.',
    pullQuote: 'A thoughtful plan can be better than using force.',
  },
  {
    title: 'The Ramayana',
    author: 'Traditionally attributed to Valmiki',
    lens: 'Moral and ethical',
    image: 'ramayana.jpg',
    analysis: 'The Ramayana shows the importance of duty, honesty, respect, and steadfast character. Rama chooses to uphold his obligations and promises even when it costs him his comfort, status, and crown, while Ravana represents how uncontrolled desire, ego, and pride lead to eventual ruin. The narrative emphasizes dharma—the moral order and ethical duty that holds society together even in times of extreme personal sacrifice. As a future developer, I may build tools and systems that affect many people in their daily lives. It is easy to take shortcuts or prioritize convenience and speed over what is right, but Rama’s commitment to duty reminds me to stick to strong ethical standards. Whether managing user privacy, safeguarding critical databases, or designing transparent algorithms, ethics cannot be treated as an afterthought. This story reminds me to act responsibly, honor the trust placed in me by users and teammates, and think deeply about how my choices affect others.',
    pullQuote: 'This story reminds me to act responsibly and think about how my choices affect others.',
  },
  {
    title: 'The Mahabharata',
    author: 'Traditionally attributed to Vyasa',
    lens: 'Moral and social',
    image: 'mahabharat.jpg',
    analysis: 'The Mahabharata shows that conflicts are not always simple, and people can face difficult choices where every path carries consequences. Characters like Karna, Bhishma, and Arjuna are caught between competing loyalties, family ties, and social duties, showing that real life rarely offers clear-cut heroes or pure villains. In the Bhagavad Gita portion of the epic, Arjuna’s moral hesitation on the battlefield highlights the heavy emotional weight of having to make critical decisions under pressure. This reminds me of technology questions about privacy, algorithmic bias, and engineering trade-offs where optimizing for one metric might disadvantage certain communities. A choice can help some people and harm others simultaneously. The epic encourages me to look at problems from multiple angles, listen to dissenting perspectives, and accept that making ethical decisions requires deep reflection instead of seeing every problem as simply right or wrong. It inspires me to weigh long-term societal effects before deploying automated systems.',
    pullQuote: 'Making ethical decisions requires deep reflection instead of seeing every problem as simply right or wrong.',
  },
  {
    title: 'The Iliad',
    author: 'Homer',
    lens: 'Character and psychological',
    image: 'iliad.jpg',
    analysis: 'Achilles shows how pride and quick reactions can hurt both a person and their team. Even though he is the greatest warrior on the battlefield, his anger, wounded pride, and decision to withdraw from the fight end up costing the lives of his fellow soldiers and his closest friend, Patroclus. Only when he meets King Priam in grief does Achilles finally see the shared vulnerability and suffering of humanity, allowing his destructive fury to subside. In software work, individual technical brilliance alone is never enough to finish a successful project. Skill alone is not enough. Teams also need clear communication, cooperation, empathy, and shared goals. When an engineer lets ego or defensiveness dominate code reviews and architectural discussions, the whole project suffers. The story is a strong reminder to keep my emotions in check, listen to constructive feedback, and always prioritize the collective success and healthy culture of the team.',
    pullQuote: 'Skill alone is not enough. Teams also need clear communication, cooperation, and shared goals.',
  },
  {
    title: 'The Odyssey',
    author: 'Homer',
    lens: 'Adventure and character',
    image: 'odyssey.jpg',
    analysis: 'Odysseus faces many problems, delays, and monsters, but he keeps trying to return home to Ithaca. What makes him stand out is not just his strength, but his ability to adapt his plans and think on his feet whenever he meets an unexpected danger. At the same time, his journey reveals the dangers of overconfidence; boasting his true identity to the Cyclops Polyphemus brings years of unnecessary hardship upon his crew. Yet as he matures through his journey, he learns discretion, patience, and how to operate in disguise until the right moment arrives. His journey reminds me of debugging a difficult system: progress takes patience, flexible thinking, and learning from mistakes. When bugs and unexpected setbacks come up, I should keep working toward my goal and change my approach when needed instead of giving up. Overcoming complex technical hurdles requires resilience and the discipline to think through each step before rushing into action.',
    pullQuote: 'His journey reminds me of debugging a difficult system: progress takes patience, flexible thinking, and learning from mistakes.',
  },
  {
    title: 'The Song of Roland',
    author: 'Anonymous',
    lens: 'Moral and historical',
    image: 'roland.jpg',
    analysis: 'Roland values loyalty, bravery, and chivalric honor, but his pride keeps him from sounding his olifant horn to summon Charlemagne’s main army until it is already too late for his rear-guard. His companion Oliver offers practical counsel, arguing that true courage includes prudence and protecting one’s men, yet Roland lets personal reputation get in the way of safety. In technology and system engineering, ignoring warning signs, hiding security flaws, or attempting to resolve critical outages alone can lead to catastrophic failure. Asking for help and telling the team about a problem are signs of responsibility, not weakness. Transparent reporting, post-mortem reviews without blame, and early collaboration save projects from avoidable collapse. Roland’s story teaches me that practical wisdom, collective safety, and teamwork should always take priority over personal ego.',
    pullQuote: 'Asking for help and telling the team about a problem are signs of responsibility, not weakness.',
  },
  {
    title: 'The Tale of Genji',
    author: 'Murasaki Shikibu',
    lens: 'Psychological and cultural',
    image: 'genji.jpg',
    analysis: 'The Tale of Genji explores delicate human feelings, complex social relationships, and the Japanese aesthetic of mono no aware—the deep appreciation of how fragile and impermanent life is. Murasaki Shikibu pays close attention to subtle shifts in mood, unspoken thoughts, poetry, and the emotional currents that shape human interactions beneath formal court rituals. Reading this reminds me that people are far more than numbers, analytics, or user data points on a screen. In today’s tech-driven world, it is easy to view users merely as conversion rates or behavioral statistics. When designing software interfaces, algorithms, and automated workflows, I should care about how people feel and make sure that their experiences, dignity, and real-world needs remain at the center of the design. Good technology should feel humane, accessible, and considerate of the human context.',
    pullQuote: 'Technology should make sure that people’s experiences, dignity, and real-world needs remain at the center.',
  },
  {
    title: 'Les Misérables',
    author: 'Victor Hugo',
    lens: 'Social and moral',
    image: 'miserables.webp',
    analysis: 'Jean Valjean’s story shows how compassion and forgiveness can help a person change and rebuild their life, while Javert follows rules rigidly without considering the human situation. Bishop Myriel’s unexpected mercy breaks Valjean’s cycle of bitterness, inspiring him to dedicate his life to protecting others like Fantine and Cosette. In contrast, Javert believes that once a criminal, always a criminal; his inability to reconcile moral goodness with legal technicalities leads to his tragic collapse. Technology can also cause harm when it applies rules without understanding people’s needs, such as automated algorithms that penalize individuals without considering context. In automated screening, credit ratings, or digital justice systems, inflexible rules can trap vulnerable people without giving them a second chance. This story reminds me to value fairness, context, second chances, and human dignity when creating systems.',
    pullQuote: 'Technology can also cause harm when it applies rules without understanding people’s needs.',
  },
  {
    title: 'Psalm 91',
    author: 'The Book of Psalms',
    lens: 'Religious and thematic',
    analysis: 'Psalm 91 speaks of finding shelter, peace, and strength during danger and uncertainty. The psalm uses vivid imagery of dwelling in the secret place of the Most High, finding refuge under protective wings, and walking through perils without fear. For me, it is a reminder to build strong personal, spiritual, and ethical foundations so that stressful times do not shake my values or cloud my judgment. In computer systems, dependable foundations and secure architectures help protect people when unexpected failures happen. If the foundational layer is weak or rushed, the entire structure becomes vulnerable to failure under stress. On a personal level, the psalm encourages me to face difficult times, academic stress, complex projects, and uncertain future challenges with faith, steady endurance, and quiet confidence.',
    pullQuote: 'Dependable foundations help protect people when unexpected failures happen.',
  },
];

const navigation = [
  { id: 'contents', label: 'Contents' },
  { id: 'profile', label: 'Profile' },
  { id: 'analyses', label: 'Analyses' },
  { id: 'favorite', label: 'Favorite Work' },
  { id: 'summary', label: 'Summary' },
  { id: 'reflection', label: 'Reflection' },
];

const questions = [
  {
    question: 'How has your understanding and appreciation of literature changed throughout the course?',
    answer: 'I now see that stories do more than entertain. They help us understand people, cultures, choices, and the world. I also see how lessons from old stories can connect to life and technology today. I have become more willing to look beyond the plot and consider why a story still matters to readers from different backgrounds. Before this course, I mostly read things related to programming and tech, so I did not spend much time thinking about what literature can teach. Now I realize that understanding characters and their decisions is actually similar to understanding users and how they think. I also started to appreciate how different cultures express the same ideas about fairness, courage, and responsibility through their stories. It made me more curious about reading more on my own, even outside of school.',
  },
  {
    question: 'What challenges did you encounter when reading and analyzing literary masterpieces, and how did you overcome them?',
    answer: 'Some stories had unfamiliar settings, characters, and ideas. I took time to follow the events and think about what each character did and why. Connecting the stories to my life as a Computer Science student also helped me understand them. I learned that pausing to consider a character’s situation can reveal more than judging an action by itself. At first, I found it hard to relate to stories set in ancient times or in cultures very different from mine. The language was also difficult sometimes, especially with older texts. What helped me was taking notes and breaking the story into smaller parts so I could focus on one event or character at a time. I also talked with classmates about what we thought certain scenes meant, and hearing their ideas gave me new ways to look at the same story. Over time, I got more comfortable with not understanding everything right away and just letting the story speak for itself.',
  },
  {
    question: 'Which literary lens or approach influenced your interpretation of literature the most? Why?',
    answer: 'The moral and ethical lens influenced me the most. It helped me think about right and wrong, responsibility, and the effects of our choices. I saw these ideas clearly in the Ramayana and found that they also connect to making responsible technology. This lens also encouraged me to notice how a character’s decisions affect the people around them. I think this lens matters a lot to me because in Computer Science, we are always making choices that can affect real people. Whether it is about data privacy, how an algorithm treats different users, or how accessible a product is, there is always a moral side to what we build. The moral and ethical lens trained me to ask not just “what happens?” but “is this right?” and “who might be affected?” That way of thinking is something I want to carry into my future work as a developer.',
  },
  {
    question: 'What important realizations about life, society, culture, or human nature have you gained?',
    answer: 'I learned that people and problems are not always simple. Pride, fear, and selfishness can cause harm, while empathy, teamwork, and asking for help can make a difference. I also learned that people’s feelings and experiences should not be ignored. Understanding someone’s perspective takes patience, especially when their choices are different from what I expect. Another thing I realized is that many of the issues in these old stories are still happening today. People still struggle with pride, still face unfair systems, and still have to decide between doing what is easy and doing what is right. Reading these stories made me more aware of how the people around me might be going through their own struggles, even if they do not show it. It also showed me that no one has all the answers, and that is okay. What matters is that we keep trying to understand and to do better.',
  },
  {
    question: 'How can you apply the lessons and values learned from Great Books in your personal, academic, or future professional life?',
    answer: 'I can be honest, responsible, and open to other people’s ideas. In my studies and future work, I can think about how my choices affect users, ask for help when I need it, and design technology that is fair, useful, and respectful of people. I can put these values into practice by listening to feedback and considering the needs of different people before deciding on a solution. For example, in my senior project about AI-driven flood prediction and evacuation, I need to make sure the system actually helps the people who need it most, not just the ones who are easiest to reach. The stories I read reminded me that good intentions are not enough if the results still leave someone behind. I also want to be the kind of teammate who listens and stays patient, because I saw in stories like the Iliad and the Song of Roland that being skilled means nothing if you cannot work with others. These are things I plan to practice every day, not just in big projects but also in small decisions.',
  },
];

const pageIds = [
  'cover',
  'contents',
  'profile',
  'analyses',
  ...analyses.map((_, index) => `analysis-${index + 1}`),
  'favorite',
  'summary',
  'reflection',
  'colophon',
];

const TURN_MS = 900;

type Turn = {
  sheet: number;
  forward: boolean;
  to: number;
};

/* ============================
   UTILITIES
   ============================ */

function readingTime(text: string): number {
  const words = text.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

/* ============================
   SMALL COMPONENTS
   ============================ */

function PageHead({ part, title }: { part: string; title: string }) {
  return <div className="page-head"><span>{part}</span><span>{title}</span></div>;
}

function OptionalImage({
  src,
  alt,
  placeholder,
  className,
}: {
  src: string;
  alt: string;
  placeholder: string;
  className: string;
}) {
  const [available, setAvailable] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);

  // Lazy loading via IntersectionObserver
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className} ref={containerRef}>
      {available
        ? (inView
          ? <img ref={imgRef} src={src} alt={alt} onError={() => setAvailable(false)} loading="lazy" />
          : null)
        : placeholder}
    </div>
  );
}

function ReadingProgress({ current, total }: { current: number; total: number }) {
  const pct = ((current + 1) / total) * 100;
  return <div className="reading-progress" style={{ width: `${pct}%` }} />;
}

function FloatingParticles() {
  const particles = useRef(
    Array.from({ length: 24 }, (_, i) => ({
      key: i,
      left: `${5 + Math.random() * 90}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${7 + Math.random() * 9}s`,
      size: `${2 + Math.random() * 3}px`,
      opacity: 0.15 + Math.random() * 0.45,
    })),
  ).current;

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.key}
          className="particle"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}

function KeyboardHint() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const key = 'gb-keyboard-hint-v1';
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, '1');
    // Small delay so the page settles first
    const showTimer = setTimeout(() => setVisible(true), 1200);
    const hideTimer = setTimeout(() => setVisible(false), 6500);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className={`keyboard-hint${visible ? ' visible' : ''}`}>
      Press <kbd>←</kbd> <kbd>→</kbd> or swipe to turn pages
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('gb-theme');
    return saved === 'candlelight';
  });

  useEffect(() => {
    const theme = dark ? 'candlelight' : 'daylight';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gb-theme', theme);
  }, [dark]);

  return (
    <button
      className="theme-toggle"
      onClick={() => setDark((d) => !d)}
      title={dark ? 'Switch to daylight reading' : 'Switch to candlelight reading'}
      aria-label={dark ? 'Switch to daylight reading' : 'Switch to candlelight reading'}
    >
      <span className="theme-toggle-icon">{dark ? '☀️' : '🕯️'}</span>
    </button>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 300);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      className={`back-to-top${visible ? ' visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Back to top"
      aria-label="Back to top"
    >
      ↑
    </button>
  );
}

function PullQuote({ text }: { text: string }) {
  return <blockquote className="pull-quote">{text}</blockquote>;
}

function ReadingTimeBadge({ text }: { text: string }) {
  const minutes = readingTime(text);
  return (
    <span className="reading-time">
      <span className="reading-time-icon">⏱</span>
      {minutes} min read
    </span>
  );
}

/* ============================
   MAIN APP
   ============================ */

function App() {
  const hash = window.location.hash.slice(1);
  const hashPage = hash ? pageIds.indexOf(hash) : -1;
  const initialPage = hashPage > 0 ? hashPage : 0;
  const stageRef = useRef<HTMLDivElement>(null);
  const currentPageRef = useRef(initialPage);
  const busyRef = useRef(false);
  const timerRef = useRef<number | undefined>(undefined);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [turningClass, setTurningClass] = useState('');
  const pageCount = pageIds.length;
  const displayedPage = turn?.to ?? currentPage;

  const scrollToStage = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const top = stage.getBoundingClientRect().top;
    if (top < 60) {
      window.scrollTo({ top: window.pageYOffset + top - 80, behavior: 'smooth' });
    }
  }, []);

  const go = useCallback((to: number) => {
    const from = currentPageRef.current;
    if (busyRef.current || to < 0 || to >= pageCount || to === from) return;

    // Jump (non-adjacent pages)
    if (Math.abs(to - from) > 1) {
      currentPageRef.current = to;
      setCurrentPage(to);
      setTurn(null);
      setTurningClass('');
      scrollToStage();
      return;
    }

    busyRef.current = true;
    const forward = to > from;
    setTurningClass(forward ? 'turning-forward' : 'turning-backward');
    setTurn({ sheet: forward ? from : to, forward, to });
    scrollToStage();
    timerRef.current = window.setTimeout(() => {
      currentPageRef.current = to;
      setCurrentPage(to);
      setTurn(null);
      setTurningClass('');
      busyRef.current = false;
      timerRef.current = undefined;
    }, TURN_MS + 30);
  }, [pageCount, scrollToStage]);

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        go(currentPageRef.current + 1);
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        go(currentPageRef.current - 1);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [go]);

  // Cleanup timer
  useEffect(() => () => {
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
  }, []);

  function pageIndex(id: string) {
    return pageIds.indexOf(id);
  }

  function turnLink(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const index = pageIndex(id);
    if (index >= 0) {
      event.preventDefault();
      go(index);
    }
  }

  const bookmarkIndex = navigation.reduce((best, item) => {
    const index = pageIndex(item.id);
    return index <= displayedPage && index > best ? index : best;
  }, -1);

  function renderSheet(page: React.ReactNode, index: number, className = '') {
    const turned = turn?.sheet === index ? turn.forward : index < currentPage;
    const isActivelyTurning = turn?.sheet === index;
    const isCurrentPage = index === displayedPage;
    const zIndex = turn?.sheet === index
      ? pageCount + 5
      : index < currentPage ? index + 1 : pageCount - index;
    const id = pageIds[index] || undefined;
    const classes = [
      'sheet',
      className,
      turned ? 'turned' : '',
      isActivelyTurning ? turningClass : '',
      isCurrentPage ? 'active-page' : '',
    ].filter(Boolean).join(' ');

    return (
      <section
        className={classes}
        id={id}
        key={index}
        style={{ zIndex }}
      >
        {page}
      </section>
    );
  }

  return (
    <>
      <ReadingProgress current={displayedPage} total={pageCount} />
      <KeyboardHint />
      <ThemeToggle />
      <BackToTop />

      <header className="site">
        <nav className="menu" aria-label="Main">
          <a className="brand" href="#cover" onClick={(event) => turnLink(event, 'cover')}>Literary Journey</a>
          <ul>
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={pageIndex(id) === bookmarkIndex ? 'marked' : undefined}
                  aria-current={pageIndex(id) === bookmarkIndex ? 'page' : undefined}
                  onClick={(event) => turnLink(event, id)}
                >
                  {pageIndex(id) === bookmarkIndex && <span className="bookmark-icon" aria-hidden="true" />}
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <div
          className="stage"
          id="stage"
          ref={stageRef}
          onTouchStart={(event) => {
            const touch = event.touches[0];
            touchStartRef.current = { x: touch.clientX, y: touch.clientY };
          }}
          onTouchEnd={(event) => {
            const start = touchStartRef.current;
            if (!start) return;
            const touch = event.changedTouches[0];
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;
            touchStartRef.current = null;
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
              go(dx < 0 ? currentPageRef.current + 1 : currentPageRef.current - 1);
            }
          }}
        >
          {/* COVER */}
          {renderSheet(
            <>
              <FloatingParticles />
              <p className="kicker">A Great Books Digital Portfolio</p>
              <h1>My Literary Journey</h1>
              <p className="subtitle">A record of the masterpieces I read, the lenses I learned, and the person I became in the reading.</p>
              <p className="ornament">&#10087; &#10087; &#10087;</p>
              <dl>
                <dt>Compiled by</dt><dd>SIEGFRED TROY G. BAGASINA</dd>
                <dt>Course</dt><dd>Great Books</dd>
                <dt>Year &amp; Section</dt><dd> 4th Year · GEC-GB-NRs</dd>
              </dl>
            </>,
            0,
            'cover',
          )}

          {/* CONTENTS */}
          {renderSheet(
            <>
              <PageHead part="Contents" title="Great Books" />
              <ol>
                {navigation.slice(1).map(({ id }, index) => {
                  const titles = [
                    'Student Profile',
                    'Literary Analyses',
                    'My Favorite Literary Masterpiece',
                    'Summary of Learning',
                    'Personal Reflection',
                  ];
                  return (
                    <li key={id}>
                      <span className="num">{['I.', 'II.', 'III.', 'IV.', 'V.'][index]}</span>
                      <a href={`#${id}`} onClick={(event) => turnLink(event, id)}>{titles[index]}</a>
                      <span className="dots" />
                    </li>
                  );
                })}
              </ol>
              <p className="folio">i</p>
            </>,
            1,
            'contents',
          )}

          {/* PROFILE */}
          {renderSheet(
            <>
              <PageHead part="Part I" title="Student Profile" />
              <h2><span className="chapter-no">Chapter One</span>Student Profile</h2>
              <div className="portrait-illustration">
                <OptionalImage
                  src="./img/profile.jpg"
                  alt="Student profile"
                  placeholder="Add profile.jpg to public/img to display your photograph"
                  className="photo-slot photo-slot--portrait"
                />
              </div>
              <h3>Who I Am</h3>
              <p className="dropcap">My name is Siegfred Troy G. Bagasina, and I am a fourth-year BS in Computer Science student at the University of Nueva Caceres. I enjoy gaming, building PCs, and putting together anything that comes with instructions. I also like exploring new things and trying new experiences.</p>
              <h3>Reading and Literature in My Life</h3>
              <div className="placeholder profile-reflection">As a Computer Science student, most of my reading is technical, so literature gives me a different kind of attention. Growing up in Naga City, I have always been surrounded by Bikolano and Filipino culture, and that has shaped how I read. I notice how stories carry the values, beliefs, and history of the people who tell them, and I am especially interested in how visual art and literature reflect a culture's sense of itself. Those interests have made me curious about the great works in this course, because they are the same kinds of stories that shape how people see the world. Reading them alongside my coding and research has taught me to look for patterns, weigh evidence, and ask what a text is really saying.</div>
              <h3>What I Expect from Great Books</h3>
              <div className="placeholder">I expect this course to make me a more careful and patient reader. I hope to see how the great works from different cultures and periods address the same human questions about justice, belief, love, and power, and how much those questions still matter today. Because I work on technology that affects people's lives, including my senior project on AI-driven flood prediction and evacuation, I want to learn how to think about the human side of a system and how literature helps us imagine the choices people face. I also want to get better at building arguments from evidence in the text, a skill I can use in my technical work and in my studies. By the end of the course, I hope to understand literature as a record of human experience and to read with the same rigor I bring to my code.</div>
              <p className="folio">1</p>
            </>,
            2,
            '',
          )}

          {/* ANALYSES INTRO */}
          {renderSheet(
            <>
              <PageHead part="Part II" title="Literary Analyses" />
              <h2><span className="chapter-no">Chapter Two</span>Literary Analyses</h2>
              <p className="lede">Each analysis records the masterpiece, its author, the literary lens applied, and my complete analysis.</p>
              <p className="folio">2</p>
            </>,
            3,
            'analysis-page',
          )}

          {/* INDIVIDUAL ANALYSES */}
          {analyses.map((analysis, index) => renderSheet(
            <>
              <p className="entry-no">
                Analysis {index + 1}
                <ReadingTimeBadge text={analysis.analysis} />
              </p>
              <h3>{analysis.title}</h3>
              <div className="meta"><strong>Author</strong> {analysis.author} &nbsp;·&nbsp; <strong>Lens</strong> {analysis.lens}</div>
              {analysis.image && (
                <OptionalImage
                  src={`/img/${analysis.image}`}
                  alt={`Illustration for ${analysis.title}`}
                  placeholder={`Add ${analysis.image} to public/img to display this illustration`}
                  className="image-slot"
                />
              )}
              {analysis.pullQuote && <PullQuote text={analysis.pullQuote} />}
              <div className="placeholder analysis-text">{analysis.analysis}</div>
            </>,
            index + 4,
            'leaf analysis-page',
          ))}

          {/* FAVORITE */}
          {renderSheet(
            <>
              <PageHead part="Part III" title="Favorite Masterpiece" />
              <h2><span className="chapter-no">Chapter Three</span>My Favorite Literary Masterpiece</h2>
              <div className="placeholder"><strong>The Ramayana</strong> · Traditionally attributed to Valmiki</div>
              <OptionalImage
                src="/img/ramayana.jpg"
                alt="Illustration for The Ramayana"
                placeholder="Add ramayana.jpg to public/img to display this illustration"
                className="image-slot"
              />
              <h3>Overview of the Work</h3>
              <p className="dropcap">The Ramayana tells the story of Rama, Sita, and Lakshmana during their fourteen-year exile, leading to the epic struggle against the demon king Ravana. Beyond being an adventure, it is a profound exploration of dharma, loyalty, courage, and the lasting consequences of human choices.</p>
              <h3>Specific Literary Lens</h3>
              <div className="placeholder">The moral and ethical lens. This lens examines the motives and ethical dilemmas behind each character’s actions, asking what is truly right, responsible, and just under difficult circumstances.</div>
              <h3>Why the Story Made an Impact on Me</h3>
              <div className="placeholder">The Ramayana taught me that doing the right thing is rarely the easiest path, but staying true to duty, honesty, and respect is what defines a person’s character. Rama’s willingness to accept exile without bitterness, Sita’s devotion, and Lakshmana’s loyalty gave me a deeper appreciation for selfless commitment. At the same time, Ravana’s downfall showed how unchecked pride, ego, and greed can destroy even the most powerful individuals. True strength is not measured by sheer physical power or technical mastery; it is rooted in humility, sound moral character, and standing up for what is right.</div>
              <PullQuote text="True strength is not only physical power; it also means having good character and standing by what is right." />
              <h3>Themes, Characters, and Lessons</h3>
              <div className="placeholder">Through Rama’s sense of duty, Sita’s resilience, Hanuman’s selfless service, and Ravana’s tragic pride, the epic illustrates the eternal conflict between righteousness and selfishness. It teaches that true leadership is fundamentally about accountability, service, and considering how personal choices ripple across an entire community.</div>
              <h3>Personal Connection</h3>
              <div className="placeholder">As a future software developer and computer scientist, the systems I build will have real-world consequences for users and communities. The Ramayana constantly reminds me to approach engineering with a strong moral compass: prioritizing user safety, being honest about limitations, and never allowing ambition to overshadow the ethical responsibility I owe to others.</div>
              <p className="folio">3</p>
            </>,
            14,
            '',
          )}

          {/* SUMMARY */}
          {renderSheet(
            <>
              <PageHead part="Part IV" title="Summary of Learning" />
              <h2><span className="chapter-no">Chapter Four</span>Summary of Learning</h2>
              <p className="dropcap">Great Books taught me that stories from different cultures and eras can help us understand human nature, moral conflict, and the choices we face every day. Job 38 reminded me to stay humble before the vastness of the world. The Panchatantra showed the enduring power of strategy and practical diplomacy, while the Ramayana grounded me in duty, selfless commitment, and good character. The Mahabharata showed that real-life ethics are complex, with legitimate duties pulling people in different directions. The Iliad and The Song of Roland served as sobering warnings against unchecked pride, arrogance, and refusing help from teammates. The Odyssey taught me the necessity of resilience, adaptable thinking, and patience when debugging life’s hurdles. The Tale of Genji reminded me to look beyond surface-level data and honor people’s unspoken feelings and dignity. Les Misérables proved that true justice requires empathy, context, and redemption, while Psalm 91 provided reassurance that strong foundations bring steady hope amidst uncertainty.</p>
              <p>Together, these works have changed how I view my education in Computer Science. Writing efficient algorithms and building intelligent systems mean very little if they are disconnected from human empathy and moral responsibility. Whether I am collaborating with classmates, solving complex technical bugs, or designing tools that serve my community in Naga City, these masterpieces have taught me to listen carefully, act with integrity, and place the human experience at the heart of everything I create.</p>
              <p className="folio">4</p>
            </>,
            15,
            '',
          )}

          {/* REFLECTION */}
          {renderSheet(
            <>
              <PageHead part="Part V" title="Personal Reflection" />
              <h2><span className="chapter-no">Chapter Five</span>Personal Reflection</h2>
              <p className="lede">A reflection on my overall learning journey in Great Books.</p>
              <ol className="questions">
                {questions.map(({ question, answer }) => (
                  <li key={question}><p className="q">{question}</p><div className="placeholder">{answer}</div></li>
                ))}
              </ol>
              <p className="ornament-rule">&#10087;</p>
              <p className="lede">"The Lord answered Job out of the whirlwind." - Job 38:1</p>
              <p className="folio">5</p>
            </>,
            16,
            '',
          )}

          {/* COLOPHON */}
          {renderSheet(
            <p>My Literary Journey · A Great Books Digital Portfolio · Siegfred Troy G. Bagasina</p>,
            17,
            'colophon-sheet',
          )}

          {/* STORY BOOKMARKS */}
          {displayedPage >= 3 && displayedPage < 4 + analyses.length && (
            <nav className="story-bookmarks" aria-label="Story bookmarks">
              <a
                href="#analyses"
                className={displayedPage === 3 ? 'active' : undefined}
                aria-current={displayedPage === 3 ? 'page' : undefined}
                onClick={(event) => turnLink(event, 'analyses')}
              >
                Intro
              </a>
              {analyses.map((analysis, index) => {
                const id = `analysis-${index + 1}`;
                const active = displayedPage === index + 4;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={active ? 'active' : undefined}
                    aria-current={active ? 'page' : undefined}
                    title={analysis.title}
                    onClick={(event) => turnLink(event, id)}
                  >
                    {analysis.title}
                  </a>
                );
              })}
            </nav>
          )}
        </div>

        {/* CONTROLS */}
        <div className="controls">
          <button id="prevPage" type="button" onClick={() => go(currentPageRef.current - 1)} disabled={displayedPage === 0}>
            &lsaquo; Previous page
          </button>
          <span id="pageInfo" aria-live="polite">{displayedPage + 1} of {pageCount}</span>
          <button id="nextPage" type="button" onClick={() => go(currentPageRef.current + 1)} disabled={displayedPage === pageCount - 1}>
            Next page &rsaquo;
          </button>
        </div>
      </main>
    </>
  );
}

export default App;
