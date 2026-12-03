import { Logo } from "@/components/brand/Logo";

/**
 * Logo splash on the first Home visit of a browser session (CSS only, ~1.4s,
 * never blocks clicks; skipped under reduced motion and on repeat visits).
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
        <Logo size={56} showGlobal />
      </div>
    </>
  );
}
