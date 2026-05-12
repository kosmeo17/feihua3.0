const topicInput = document.getElementById("topic");
const lengthSelect = document.getElementById("length");
const resultBox = document.getElementById("result");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const fakeBtn = document.getElementById("fakeBtn");
const backBtn = document.getElementById("backBtn");
const bossMask = document.getElementById("bossMask");
const pageBody = document.body;

const intros = [
  "从整体节奏看，{topic}已经进入了关键推进期。",
  "围绕{topic}，我们目前形成了阶段性共识。",
  "就{topic}而言，当前的核心不在做不做，而在怎么做得更稳。",
  "关于{topic}，团队在方向上保持了高度一致。"
];

const middles = [
  "接下来要持续关注横向协同，把信息差尽量前置消化。",
  "为了保证落地质量，需要在过程中不断校准优先级。",
  "我们会以结果为导向，兼顾效率与风险平衡。",
  "在执行层面，建议先小步试错，再逐步放大成果。"
];

const endings = [
  "只要节奏不乱，后续产出会自然体现价值。",
  "总体来看，这件事值得继续投入并保持耐心。",
  "后续我会同步进展，确保关键节点可追踪、可复盘。",
  "下一阶段会更聚焦关键动作，推动形成闭环。"
];

function shuffle(arr) {
  const copied = [...arr];
  for (let i = copied.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copied[i], copied[j]] = [copied[j], copied[i]];
  }
  return copied;
}

function pickSequence(arr, count) {
  if (count <= arr.length) {
    return shuffle(arr).slice(0, count);
  }

  const sequence = [];
  let pool = [];

  while (sequence.length < count) {
    if (pool.length === 0) {
      pool = shuffle(arr);
    }

    const next = pool.pop();
    const last = sequence[sequence.length - 1];

    if (next !== last) {
      sequence.push(next);
    }
  }

  return sequence;
}

function generateText() {
  const topic = topicInput.value.trim();
  const length = Number(lengthSelect.value) || 2;
  const paragraphs = [];
  const introSequence = pickSequence(intros, length);
  const middleSequence = pickSequence(middles, length);
  const endingSequence = pickSequence(endings, length);

  for (let i = 0; i < length; i += 1) {
    const paragraph =
      `${introSequence[i]} ${middleSequence[i]} ${endingSequence[i]}`.replaceAll(
        "{topic}",
        topic || "该事项"
      );
    paragraphs.push(paragraph);
  }

  resultBox.textContent = paragraphs.join("\n\n");
}

async function copyText() {
  const content = resultBox.textContent.trim();
  if (!content) return;

  try {
    await navigator.clipboard.writeText(content);
    copyBtn.textContent = "已复制";
    setTimeout(() => {
      copyBtn.textContent = "复制";
    }, 1200);
  } catch {
    copyBtn.textContent = "复制失败";
    setTimeout(() => {
      copyBtn.textContent = "复制";
    }, 1200);
  }
}

generateBtn.addEventListener("click", generateText);
copyBtn.addEventListener("click", copyText);
function showBossMode() {
  pageBody.classList.add("boss-mode");
  bossMask.setAttribute("aria-hidden", "false");
  bossMask.classList.remove("hidden");
}

function hideBossMode() {
  pageBody.classList.remove("boss-mode");
  bossMask.setAttribute("aria-hidden", "true");
  bossMask.classList.add("hidden");
}

fakeBtn.addEventListener("click", showBossMode);
backBtn.addEventListener("click", hideBossMode);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !bossMask.classList.contains("hidden")) {
    hideBossMode();
  }
});
