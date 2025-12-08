<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>NBA 2K Virtual Player Investment Tracker</title>
  <link rel="stylesheet" href="styles.css" />
  <script defer src="app.js"></script>
</head>
<body data-page="home">
  <header class="site-header">
    <div class="logo">NBA 2K Virtual Investor</div>
    <nav class="nav">
      <a href="index.html" class="active">Home</a>
      <a href="invest.html">Invest</a>
      <a href="portfolio.html">Portfolio</a>
    </nav>
  </header>

  <main class="container">
    <!-- Hero section -->
    <section class="hero">
      <h1>NBA 2K Virtual Player Investment Tracker</h1>
      <p>
        I built this project because me and my roommate are always arguing about 
        which players in MyTeam mode are actually worth the VC. I wanted to create 
        something where we could track our picks over time and see who's better at 
        predicting player performance. It's basically like a stock market simulator 
        but for NBA 2K players instead of companies.
      </p>
      <div class="hero-actions">
        <a href="invest.html" class="btn primary">Pick Your Players</a>
        <a href="portfolio.html" class="btn ghost">Check My Stats</a>
      </div>
      <p class="subtitle">
        Built for CIS 3020 using HTML, CSS, and JavaScript. Everything runs in the 
        browser right now using LocalStorage - no backend yet but I'm planning to 
        add that later if I have time.
      </p>
    </section>

    <!-- What this project does -->
    <section id="overview" class="card-grid">
      <article class="card">
        <h2>What This Does</h2>
        <p>
          Basically you allocate fake money to different NBA 2K players based on 
          their overall ratings and how you think they'll perform. Right now I'm 
          using mock data for about 20 popular players, but the idea is you can 
          track your "investments" and see if you made good choices.
        </p>
        <ul>
          <li>Pick players you think will do well</li>
          <li>Track your portfolio value (it's all virtual money)</li>
          <li>Compete with friends to see who's the best talent scout</li>
        </ul>
        <p>
          The hardest part was figuring out how to calculate ROI percentages. I kept 
          getting NaN errors because I forgot to convert the LocalStorage strings to 
          numbers first. Took me like 2 hours to figure that out.
        </p>
      </article>

      <article class="card">
        <h2>Design & Interface</h2>
        <p>
          I went with a dark theme because most NBA 2K menus use dark backgrounds, 
          so I wanted it to feel familiar. The orange accent color is inspired by 
          basketballs obviously.
        </p>
        <ul>
          <li>Three main pages: Home, Invest, and Portfolio</li>
          <li>Simple navigation - tried to keep it clean</li>
          <li>Designed for desktop first (mobile version is kinda basic)</li>
          <li>Used tables for the portfolio data since that made the most sense</li>
        </ul>
      </article>
    </section>

    <!-- Technical stuff -->
    <section id="tech" class="card-grid">
      <article class="card">
        <h2>How I Built It</h2>
        <p>
          This is a front-end only project for now. I have three HTML pages 
          (index.html, invest.html, portfolio.html) that all share the same 
          stylesheet. The app.js file handles all the player data and portfolio 
          calculations.
        </p>
        <ul>
          <li>Vanilla JavaScript - no frameworks (wanted to understand the basics first)</li>
          <li>LocalStorage to save investments between sessions</li>
          <li>CSS Grid for the card layouts</li>
          <li>Tried to make it responsive but it works better on desktop</li>
        </ul>
        <p>
          Originally I wanted to use React but decided that was probably overkill 
          for a class project. Plus I needed to actually learn JavaScript properly 
          before jumping into frameworks.
        </p>
      </article>

      <article class="card">
        <h2>Backend Plans (Not Built Yet)</h2>
        <p>
          If I have time after finals, I want to add a proper backend with user 
          accounts. I've been reading about Node.js and Express, and I think I'd 
          use MySQL for the database since that's what we covered in class.
        </p>
        <p>The database would probably need these tables:</p>
        <ul>
          <li>Users table for login info</li>
          <li>Players table with their stats and ratings</li>
          <li>Investments table to track who invested in what</li>
        </ul>
        <p>
          I sketched out some API endpoints like GET /api/players and POST /api/invest 
          but haven't actually built them yet. That's phase 2 if this project continues.
        </p>
      </article>
    </section>

    <!-- What I learned -->
    <section id="learning" class="card-grid">
      <article class="card">
        <h2>Tools & Skills</h2>
        <p>This project helped me get better at:</p>
        <ul>
          <li>VS Code - learned some useful shortcuts</li>
          <li>Chrome DevTools especially the console for debugging</li>
          <li>Working with JSON data</li>
          <li>LocalStorage API (didn't even know this existed before)</li>
          <li>CSS Grid which is way better than I thought</li>
        </ul>
        <p>
          I also learned that I should read documentation more carefully. I wasted 
          time trying to use an NBA stats API in week 2 but hit rate limits immediately 
          because I didn't read the free tier restrictions. That's why I switched to 
          mock data.
        </p>
      </article>

      <article class="card">
        <h2>Challenges I Ran Into</h2>
        <ul>
          <li>Getting the portfolio calculations right - percentages are tricky</li>
          <li>Making the invest page actually update the portfolio page</li>
          <li>Figuring out how to structure the JavaScript without making spaghetti code</li>
          <li>Styling forms to not look terrible</li>
        </ul>
        <p>
          Most problems I solved by console.logging everything until I found the issue. 
          Also spent a lot of time on Stack Overflow and MDN docs. The localStorage 
          stuff was confusing at first because you have to stringify objects before 
          saving them.
        </p>
      </article>
    </section>

    <!-- Future ideas -->
    <section id="future" class="card-grid">
      <article class="card">
        <h2>What's Next</h2>
        <p>Features I want to add if I keep working on this:</p>
        <ul>
          <li>User login so multiple people can use it</li>
          <li>Real NBA stats from an API (need to find one with good free tier)</li>
          <li>Charts to visualize portfolio performance - probably Chart.js</li>
          <li>Maybe rebuild it in React once I learn that</li>
          <li>Leaderboard to compare with friends</li>
        </ul>
      </article>

      <article class="card">
        <h2>Help/Feedback Needed</h2>
        <ul>
          <li>Is the investment flow intuitive? Some classmates said it was confusing</li>
          <li>Should I add more players or is 20 enough for a demo?</li>
          <li>Any suggestions for making the mobile version better?</li>
          <li>How do I deploy this? Thinking GitHub Pages or Netlify</li>
        </ul>
        <p>
          If anyone has experience with NBA APIs or knows a good one for player stats, 
          let me know. That would make this project way cooler than just using fake data.
        </p>
      </article>
    </section>
  </main>

  <footer class="site-footer">
    <p>Devonte A. Tanner &mdash; CIS 3020 &mdash; NBA 2K Virtual Player Investment Tracker</p>
  </footer>
</body>
</html>