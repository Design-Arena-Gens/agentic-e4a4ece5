export default function Page() {
  return (
    <main className="container">
      <div className="card">
        <h1>How to Make an App</h1>
        <p className="lede">A minimal, end-to-end path you can follow today.</p>

        <section className="steps">
          <article className="step">
            <h3>1) Pick a platform</h3>
            <p>
              Web is fastest to ship and easiest to deploy. Use <strong>Next.js</strong> for
              full-stack React with server rendering, APIs, and file-based routing.
            </p>
          </article>

          <article className="step">
            <h3>2) Scaffold your project</h3>
            <p>
              Create a Next.js app:
            </p>
            <pre><code>npx create-next-app@latest my-app --ts --app --eslint</code></pre>
          </article>

          <article className="step">
            <h3>3) Build your first screen</h3>
            <p>
              Edit <code>app/page.tsx</code> and add UI components. Keep state local at first.
            </p>
          </article>

          <article className="step">
            <h3>4) Add data</h3>
            <p>
              Start with mocked data. When ready, add an API route in <code>app/api/*</code>
              or connect to a hosted DB (e.g. Postgres on Vercel, PlanetScale, Supabase).
            </p>
          </article>

          <article className="step">
            <h3>5) Ship it</h3>
            <p>
              Build and deploy:
            </p>
            <pre><code>npm run build
npx vercel deploy --prod</code></pre>
          </article>
        </section>

        <p className="footer">
          This site itself is a Next.js example. Use it as a template and expand.
        </p>
        <a className="button" href="https://nextjs.org/docs" target="_blank" rel="noreferrer">Read Next.js Docs</a>
      </div>
    </main>
  );
}
