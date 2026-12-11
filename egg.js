// curious? good. that's the whole point.
(() => {
  const it = document.documentElement.lang === "it";
  const t = (en, itText) => (it ? itText : en);

  // 1. devtools banner
  console.log(
    "%c>_ bl4ck74rs3c",
    "font: bold 22px monospace; color: #3ddc84"
  );
  console.log(
    "%c" + t(
      "Reading the console? Respect.\nHints: robots.txt knows a secret. ↑↑↓↓←→←→BA works here.",
      "Leggi la console? Rispetto.\nIndizi: robots.txt sa un segreto. ↑↑↓↓←→←→BA qui funziona."
    ),
    "font: 13px monospace; color: #8b918c"
  );

  // overlay used by the eggs below
  const show = (lines) => {
    const box = document.createElement("div");
    box.className = "egg";
    box.setAttribute("role", "dialog");
    box.innerHTML = '<pre></pre><p class="muted">' + t("[esc / click to close]", "[esc / clic per chiudere]") + "</p>";
    box.querySelector("pre").textContent = lines.join("\n");
    const close = () => { box.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    box.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.append(box);
  };

  // 2. konami code
  const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let pos = 0;
  document.addEventListener("keydown", (e) => {
    pos = e.key === code[pos] ? pos + 1 : (e.key === code[0] ? 1 : 0);
    if (pos < code.length) return;
    pos = 0;
    show([
      "$ ./konami --exploit",
      "[*] " + t("checking input buffer...", "controllo il buffer di input..."),
      "[+] ↑↑↓↓←→←→BA",
      "[+] " + t("ACCESS GRANTED", "ACCESSO CONSENTITO"),
      "",
      "flag{0ld_sch00l_n3v3r_d13s}"
    ]);
  });

  // 3. click the big logo 5 times
  const avatar = document.querySelector(".avatar");
  let clicks = 0;
  avatar?.addEventListener("click", () => {
    if (++clicks < 5) return;
    clicks = 0;
    show([
      "$ sudo rm -rf /",
      "[sudo] " + t("password for guest:", "password per guest:") + " ********",
      t("guest is not in the sudoers file. This incident will be reported.",
        "guest non è nel file sudoers. L'incidente verrà segnalato."),
      "",
      t("(nice try)", "(bel tentativo)")
    ]);
  });
})();
