/**
 * Hero Typewriter & Floating AI Project Assistant Widget
 */
window.SudoApp = window.SudoApp || {};

function startTypewriter() {
        const catEl = document.getElementById("twCategory");
        const tagEl = document.getElementById("twTagline");
        const txtEl = document.getElementById("twText");
        if (!catEl || !tagEl || !txtEl) return;

        let idx = 0;
        let charIdx = 0;
        let deleting = false;

        function tick() {
          const item = window.SudoApp.data.TYPEWRITER_ITEMS[idx % window.SudoApp.data.TYPEWRITER_ITEMS.length];
          catEl.textContent = item.category;
          tagEl.textContent = item.tagline;

          if (!deleting) {
            charIdx++;
            txtEl.textContent = item.line.slice(0, charIdx);
            if (charIdx >= item.line.length) {
              deleting = true;
              setTimeout(tick, 1900);
              return;
            }
            setTimeout(tick, 34);
          } else {
            charIdx--;
            txtEl.textContent = item.line.slice(0, Math.max(0, charIdx));
            if (charIdx <= 0) {
              deleting = false;
              idx++;
              setTimeout(tick, 280);
              return;
            }
            setTimeout(tick, 18);
          }
        }
        tick();
      }

      function initChatWidget() {
        const launcher = document.getElementById("aiLauncherBtn");
        const drawer = document.getElementById("aiDrawer");
        const closeBtn = document.getElementById("aiCloseBtn");
        const restartBtn = document.getElementById("aiRestartBtn");
        const endBtn = document.getElementById("aiEndBtn");
        const form = document.getElementById("aiForm");
        const input = document.getElementById("aiInput");
        const msgsEl = document.getElementById("aiMessages");
        const quickEl = document.getElementById("aiQuickReplies");
        const clockEl = document.getElementById("aiLiveClock");

        if (!launcher || !drawer || !msgsEl || !quickEl) return;

        setInterval(() => {
          if (!clockEl) return;
          try {
            clockEl.textContent =
              "IST " +
              new Date().toLocaleTimeString("en-IN", {
                timeZone: "Asia/Kolkata",
                hour12: true
              });
          } catch (e) {}
        }, 1000);

        let agentState = {
          step: "service",
          service: "",
          businessInfo: "",
          name: "",
          phone: "",
          slot: ""
        };

        function appendMsg(sender, htmlText) {
          const wrap = document.createElement("div");
          wrap.className = sender === "user" ? "flex justify-end" : "flex justify-start";
          const bubble = document.createElement("div");
          bubble.className =
            sender === "user"
              ? "max-w-[82%] rounded-2xl rounded-br-sm px-3.5 py-2.5 bg-cyan-600 text-white text-xs sm:text-sm shadow-xs"
              : "max-w-[88%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm shadow-2xs";
          bubble.innerHTML = htmlText;
          wrap.appendChild(bubble);
          msgsEl.appendChild(wrap);
          msgsEl.scrollTop = msgsEl.scrollHeight;
        }

        function setQuickReplies(chips) {
          quickEl.innerHTML = "";
          chips.forEach((label) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className =
              "px-2.5 py-1 rounded-full text-[11px] font-semibold bg-cyan-50 hover:bg-cyan-500 text-cyan-900 hover:text-white border border-cyan-200 transition cursor-pointer";
            btn.textContent = label;
            btn.addEventListener("click", () => handleUserTurn(label));
            quickEl.appendChild(btn);
          });
        }

        function resetAgentConversation(prefillTopic) {
          msgsEl.innerHTML = "";
          agentState = {
            step: "service",
            service: "",
            businessInfo: "",
            name: "",
            phone: "",
            slot: ""
          };
          appendMsg(
            "bot",
            "Namaste! I am the <strong>Sudo Technologies AI Assistant</strong>. I can help you pick the right service and book a free callback.<br/><br/><strong>1. What are you looking to build or grow?</strong>"
          );
          setQuickReplies([
            "Get More Customers (Ads/Maps)",
            "AI & Calling Assistant",
            "Mobile App",
            "Website / Portal",
            "Billing & Stock Software"
          ]);
          if (prefillTopic) {
            handleUserTurn(prefillTopic);
          }
        }

        function handleUserTurn(rawText) {
          const text = String(rawText || "").trim();
          if (!text) return;
          appendMsg("user", window.SudoApp.utils.escapeHtml(text));

          if (agentState.step === "service") {
            agentState.service = text;
            agentState.step = "business";
            appendMsg(
              "bot",
              "Great choice! <strong>2. What type of shop or business do you run, and which town/city are you in?</strong>"
            );
            setQuickReplies(["Retail Shop in Kadapa", "Clinic / Hospital", "Restaurant / Grocery", "Real Estate / Agency"]);
            return;
          }

          if (agentState.step === "business") {
            agentState.businessInfo = text;
            agentState.step = "name";
            appendMsg("bot", "Got it! <strong>3. May I know your good name?</strong>");
            setQuickReplies([]);
            return;
          }

          if (agentState.step === "name") {
            agentState.name = text;
            agentState.step = "phone";
            appendMsg(
              "bot",
              "Thank you, <strong>" +
                window.SudoApp.utils.escapeHtml(agentState.name) +
                "</strong>! <strong>4. Please share your 10-digit Mobile or WhatsApp number</strong> so our team can reach you:"
            );
            setQuickReplies([]);
            return;
          }

          if (agentState.step === "phone") {
            if (!window.SudoApp.leads.validatePhone(text)) {
              appendMsg(
                "bot",
                "Please enter a valid <strong>10-digit mobile/WhatsApp number</strong> (for example: <code>9876543210</code>)."
              );
              return;
            }
            agentState.phone = text;
            agentState.step = "slot";
            appendMsg("bot", "<strong>5. When is the best time to call or WhatsApp you?</strong>");
            setQuickReplies([
              "Today — Morning (10 AM – 1 PM)",
              "Today — Afternoon (2 PM – 5 PM)",
              "Today — Evening (5 PM – 7 PM)",
              "Tomorrow Morning"
            ]);
            return;
          }

          if (agentState.step === "slot") {
            agentState.slot = text;
            agentState.step = "done";
            const savedLead = window.SudoApp.leads.addLead({
              name: agentState.name,
              phone: agentState.phone,
              service: agentState.service,
              slot: agentState.slot,
              details: "Business & Location: " + agentState.businessInfo,
              source: "AI Help Chat Agent"
            });
            const waUrl = window.SudoApp.leads.buildWhatsAppLink(savedLead);
            appendMsg(
              "bot",
              '<div class="space-y-1.5">' +
                '<div class="font-bold text-emerald-700">&#10003; Enquiry Saved (' +
                window.SudoApp.utils.escapeHtml(savedLead.id) +
                ")</div>" +
                "<div><strong>Name:</strong> " +
                window.SudoApp.utils.escapeHtml(savedLead.name) +
                "</div>" +
                "<div><strong>Phone:</strong> " +
                window.SudoApp.utils.escapeHtml(savedLead.phone) +
                "</div>" +
                "<div><strong>Need:</strong> " +
                window.SudoApp.utils.escapeHtml(savedLead.service) +
                "</div>" +
                "<div><strong>Business:</strong> " +
                window.SudoApp.utils.escapeHtml(agentState.businessInfo) +
                "</div>" +
                "<div><strong>Time:</strong> " +
                window.SudoApp.utils.escapeHtml(savedLead.slot) +
                "</div>" +
                '<div class="pt-1.5"><a href="' +
                waUrl +
                '" target="_blank" rel="noopener" class="inline-block px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold">Continue on WhatsApp &rarr;</a></div>' +
                "</div>"
            );
            setQuickReplies(["Start New Enquiry"]);
            return;
          }

          resetAgentConversation();
        }

        window.openAiChatWithPrompt = function (topic) {
          drawer.classList.remove("hidden");
          resetAgentConversation(topic);
        };

        launcher.addEventListener("click", () => {
          drawer.classList.toggle("hidden");
          if (!drawer.classList.contains("hidden") && !msgsEl.children.length) {
            resetAgentConversation();
          }
        });

        if (closeBtn) closeBtn.addEventListener("click", () => drawer.classList.add("hidden"));
        if (restartBtn) restartBtn.addEventListener("click", () => resetAgentConversation());
        if (endBtn) {
          endBtn.addEventListener("click", () => {
            appendMsg("bot", "Chat ended. Click <strong>Restart</strong> anytime if you need help!");
            setQuickReplies(["Restart"]);
          });
        }
        if (form && input) {
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            const val = input.value;
            input.value = "";
            handleUserTurn(val);
          });
        }

        resetAgentConversation();
      }

window.SudoApp.chat = {
  startTypewriter,
  initChatWidget
};
