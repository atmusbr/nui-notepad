import isBrowser from "@utils/isBrowser";

if (import.meta.env.DEV && isBrowser()) {
  const BACKGROUND_URL = "https://atmusbr.github.io/background.jpg";
  const FAVICON_URL = "https://atmusbr.github.io/favicon.png";

  if (typeof window.GetParentResourceName !== "function") {
    window.GetParentResourceName = () => "notepad";
  }

  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : (input?.url ?? "");
    const match = /^https?:\/\/(?:notepad|nui-fallback)\/(.+)$/.exec(url);
    if (!match) return realFetch(input, init);

    const method = match[1];
    let body = {};
    try {
      if (init?.body) body = JSON.parse(init.body);
    } catch {
      /* corpo não-JSON */
    }

    console.log(`[mock] NUI ${method}`, body);
    return new Response(JSON.stringify({}), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  const applyAssets = () => {
    let icon = document.querySelector("link[rel~='icon']");
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.href = FAVICON_URL;
    document.body.style.backgroundImage = `url("${BACKGROUND_URL}")`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
  };
  if (document.body) applyAssets();
  else document.addEventListener("DOMContentLoaded", applyAssets);

  window.nui = {
    open: (text = "Escreva aqui...") =>
      window.postMessage({ Action: "Open", Payload: text }, "*"),
  };

  const seed = () => {
    window.nui.open();
    console.log(
      "%c[mock] notepad — helpers:\n  nui.open('texto')   // abre o bloco de notas",
      "font-weight:bold",
    );
  };
  setTimeout(seed, 50);
}
