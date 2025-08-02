
document.addEventListener("DOMContentLoaded", () => {

  // Your chat code here
  const form = document.getElementById("chat-form");
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  if (form && input && chatBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const userText = input.value.trim();
      if (!userText) return;

      appendMessage("user", userText);
      input.value = "";

      setTimeout(() => {
        const botReply = generateBotReply(userText);
        appendMessage("bot", botReply);
      }, 600);
    });
  }

  function appendMessage(sender, text) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
let replyCount = 0; // 👈 Place this at the top, outside the function

function generateBotReply(userText) {
  if (replyCount === 0) {
    replyCount++;
    return "Hey , hows it going with her";
  }
    if (replyCount === 1) {
    replyCount++;
    return "I see , well i just analyzed her chat and the next best message would be- .....(Please Upgrade to Premium)..... ";
  }
    if (replyCount === 2) {
    replyCount++;
    return "Nawh bro";
  }

  const replies = [
    "Nice one Amulya ",
    "W rizz 💯",
    "Try saying that with more confidence.",
    "She’s already yours, bro.",
    "Sigma move 😎",
    "That's how you do it, king 👑"
  ];

  replyCount++;
  return replies[Math.floor(Math.random() * replies.length)];

  replyCount++;
  return replies[Math.floor(Math.random() * replies.length)];
}
  // Chart.js code only if charts exist on this page
  const ctx1 = document.getElementById("responseChart")?.getContext("2d");
  if (ctx1) {
    new Chart(ctx1, {
      type: "bar",
      data: {
        labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        datasets: [{
          label: "Avg Response Time (min)",
          data: [92, 78, 101, 65, 88, 110, 75],
          backgroundColor: "#00ffd0",
          borderRadius: 6
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { color: "#ccc" },
            grid: { color: "#333" }
          },
          x: {
            ticks: { color: "#ccc" },
            grid: { display: false }
          }
        }
      }
    });

    const ctx2 = document.getElementById("interactionChart")?.getContext("2d");
    new Chart(ctx2, {
      type: "pie",
      data: {
        labels: ["Story Views", "Reactions", "DM Replies"],
        datasets: [{
          data: [40, 25, 35],
          backgroundColor: ["#00ffd0", "#007aff", "#ff4d6d"]
        }]
      },
      options: {
        plugins: {
          legend: {
            labels: { color: "#ccc" }
          }
        }
      }
    });
  }
});



