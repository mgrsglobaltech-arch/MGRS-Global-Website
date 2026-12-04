/**
 * Entry animation on the first page view of a browser session: the logo appears, then the
 * camera zooms into the orange diamond until it fills the screen, and the site is revealed.
 * CSS only (~2s), never blocks clicks; skipped under reduced motion and on repeat visits.
 */
export function IntroSplash() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{if(sessionStorage.getItem('mgrs-intro'))document.documentElement.dataset.intro='seen';else sessionStorage.setItem('mgrs-intro','1')}catch(e){}",
        }}
      />
      <div className="intro" aria-hidden>
        <div className="intro-stack">
          <div className="intro-logo">
            <span className="intro-word">mgrs</span>
            <span className="intro-diamond" />
          </div>
          <span className="intro-global">GLOBAL</span>
        </div>
      </div>
    </>
  );
}
