/* ============================================================
   DDD 课程共享组件:测验与练习 (assets/quiz.js)
   复用方式:在课程 <script> 中调用。
   makeQuiz(container, questions)  —— 单选题,即时反馈
   makeExercise(container, task)   —— 开放作答,自我检查按钮
   安全说明:所有用户可见文本一律用 textContent 渲染,
   不用 innerHTML —— 课程组件不接受不可信 HTML。
   ============================================================ */

function makeQuiz(container, questions) {
  const q = document.createElement("div");
  q.className = "quiz";

  const title = document.createElement("h3");
  title.textContent = "📝 自测:回顾与检查";
  q.appendChild(title);
  container.appendChild(q);

  questions.forEach((item, i) => {
    const block = document.createElement("div");
    block.style.marginTop = "1rem";

    const stem = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = `${i + 1}. ${item.q}`;
    stem.appendChild(strong);
    block.appendChild(stem);

    const opts = document.createElement("div");
    opts.className = "options";
    item.options.forEach((opt, j) => {
      const b = document.createElement("button");
      b.className = "option";
      b.textContent = opt;
      b.onclick = () => {
        const all = opts.querySelectorAll("button");
        all.forEach((x) => (x.disabled = true));
        fb.textContent = "";
        if (j === item.answer) {
          b.classList.add("correct");
          const span = document.createElement("span");
          span.className = "ok";
          span.textContent = "✓ 正确。";
          fb.appendChild(span);
          fb.appendChild(document.createTextNode(item.explain));
        } else {
          b.classList.add("wrong");
          all[item.answer].classList.add("correct");
          const span = document.createElement("span");
          span.className = "bad";
          span.textContent = "✗ 不对。";
          fb.appendChild(span);
          fb.appendChild(document.createTextNode(item.explain));
        }
      };
      opts.appendChild(b);
    });
    block.appendChild(opts);

    const fb = document.createElement("div");
    fb.className = "feedback";
    block.appendChild(fb);

    if (item.source) {
      const src = document.createElement("div");
      src.className = "source";
      src.textContent = "📖 依据:" + item.source;
      block.appendChild(src);
    }
    q.appendChild(block);
  });
}

function makeExercise(container, task) {
  const ex = document.createElement("div");
  ex.className = "exercise";

  const h = document.createElement("h3");
  h.textContent = "✍️ 练习:" + task.title;
  ex.appendChild(h);

  const p = document.createElement("p");
  p.textContent = task.prompt;
  ex.appendChild(p);

  const area = document.createElement("div");
  area.className = "answer-area";
  ex.appendChild(area);

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = task.placeholder || "在此输入你的答案…";
  area.appendChild(input);

  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = "检查答案";
  area.appendChild(btn);

  const fb = document.createElement("div");
  fb.className = "feedback";
  ex.appendChild(fb);

  btn.onclick = () => {
    const ans = input.value.trim();
    fb.textContent = "";
    if (!ans) {
      const span = document.createElement("span");
      span.className = "bad";
      span.textContent = "✗ 先写下你的答案再检查。";
      fb.appendChild(span);
      return;
    }
    const r = task.check(ans);
    const span = document.createElement("span");
    span.className = r.ok ? "ok" : "bad";
    span.textContent = (r.ok ? "✓ " : "✗ ") + r.message;
    fb.appendChild(span);
  };
}

function revealAnswer(button) {
  const parent = button.closest(".exercise");
  const fb = parent.querySelector(".feedback");
  fb.textContent = "";
  const span = document.createElement("span");
  span.className = "ok";
  span.textContent = "参考答案:" + button.dataset.reveal;
  fb.appendChild(span);
}
