(function() {
    emailjs.init("hhFxqe85AdCkA9HBJ");
})();

function joinWaitlist() {
    const email = document.getElementById('email').value.trim();
    if (!email) { alert("Email kiriting!"); return; }

    const randomPos = Math.floor(Math.random() * 50) + 1;

    document.getElementById('landing').classList.add('hidden');
    document.getElementById('waitlist').classList.remove('hidden');

    document.getElementById('position').innerText = "#" + randomPos;

    const userId = Math.random().toString(36).substr(2, 6);
    const myRef = window.location.origin + window.location.pathname + "?ref=" + userId;
    document.getElementById('refLink').innerText = myRef;

    let percent = ((50 - randomPos + 1) / 50) * 100;
    const bar = document.getElementById('progressBar');
    bar.style.width = percent + "%";
}

function goOnboarding() {
    document.getElementById('waitlist').classList.add('hidden');
    document.getElementById('onboarding').classList.remove('hidden');
}

function goDealfeed() {
    document.getElementById('onboarding').classList.add('hidden');
    document.getElementById('dealfeed').classList.remove('hidden');
}

function requestIntro(startup) {
    let templateParams = {
        from_name: document.getElementById("email").value || "Visitor",
        startup: startup
    };

    emailjs.send("service_u89rqtc", "template_46igu5u", templateParams)
        .then(function(response) {
            alert("✅ Xabar Gmail’ingga yuborildi!");
        }, function(error) {
            alert("❌ Xatolik: " + JSON.stringify(error));
        });
}

function toggleTheme() {
    const body = document.body;
    body.classList.toggle("light-mode");
    const btn = document.getElementById("themeToggle");
    btn.innerText = body.classList.contains("light-mode") ? "☀️" : "🌙";
}