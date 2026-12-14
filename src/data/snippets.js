// The portfolio and Hilván excerpts are copied from their repositories. The classifier
// example illustrates the documented approach until its original code is shared.
export const snippets = {
  hilvan: {
    filename: "src/maratox/relax.py",
    language: "Python",
    status: "Shortened excerpt from the team repository · code I wrote",
    url: "https://github.com/sOdreams/maratox-scheduler/blob/main/src/maratox/relax.py",
    code: `# Try each relaxation on its own and keep the ones that open a slot.
found = []
for text, apply in options:
    copy = inst.model_copy(deep=True)
    apply(copy)
    sl = _first_slot(copy, pid, test, sched, now_min)
    if sl.free:
        found.append(f"Si {text}, habría hueco libre en el plan (p. ej. {sl.free}).")
    elif sl.first and sl.occupied_only:
        found.append(f"Si {text}, coincidiría la disponibilidad (p. ej. {sl.first}), "
                     "pero esos huecos ya están ocupados en el plan.")
if not found:
    found.append("Ninguna relajación aislada basta: hacen falta varios cambios a la vez.")
return found`,
  },
  portfolio: {
    filename: "src/hooks/useTheme.js",
    language: "JavaScript · React",
    status: "Excerpt from this portfolio",
    url: "https://github.com/jalaisitu/Portfolio/blob/main/src/hooks/useTheme.js",
    code: `function toggleTheme() {
  const next = theme === "dark" ? "light" : "dark";
  preference.current = next;
  setTheme(next);

  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    /* La preferencia en memoria sigue funcionando. */
  }
}`,
  },
  classifier: {
    filename: "image-classifier.js",
    language: "JavaScript · TensorFlow.js",
    status: "Illustrative example · original source not linked",
    code: `import * as mobilenet from "@tensorflow-models/mobilenet";

async function classifyImage(imageElement) {
  const model = await mobilenet.load();
  const predictions = await model.classify(imageElement);

  return predictions.map((prediction) => ({
    label: prediction.className,
    confidence: Math.round(prediction.probability * 100),
  }));
}`,
  },
};
