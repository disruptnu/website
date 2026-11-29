import React, { useEffect, useState } from "react";

const KEY = "quant-handoff";

/**
 * /quant is the Disrupt Quant site: a separate app that Vercel serves at this address (see the
 * /quant rewrites in vercel.json). A full page load of /quant goes straight there, but in-app links
 * render this route first, so it reloads the page once to let Vercel hand the request over.
 * If the reload lands back here (local dev or preview, where there are no rewrites), it stops and
 * shows a link instead of reloading forever.
 */
export default function QuantSite() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    let last = 0;
    try {
      last = Number(sessionStorage.getItem(KEY) || 0);
    } catch {
      /* storage unavailable: still try once */
    }
    if (Date.now() - last < 5000) {
      setStuck(true);
      return;
    }
    try {
      sessionStorage.setItem(KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    window.location.replace(window.location.pathname + window.location.search);
  }, []);

  return (
    <section className="px-6 pt-40 pb-24 max-w-5xl mx-auto">
      <p className="text-lg text-gray-300">
        {stuck ? "Disrupt Quant lives at " : "Opening Disrupt Quant…"}
        {stuck && (
          <a className="underline" href="https://disruptnu.com/quant">
            disruptnu.com/quant
          </a>
        )}
      </p>
    </section>
  );
}
