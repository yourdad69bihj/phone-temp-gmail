const BACKEND = "http://YOUR_PC_IP:5000"; // IMPORTANT: Use your PC's IP address (e.g. 192.168.1.15)
const MAIL_API = "https://api.mail.tm";
let vpnActive = false;

// 1. VPN Logic
document.getElementById('vpn-btn').onclick = async () => {
    const btn = document.getElementById('vpn-btn');
    const status = document.getElementById('vpn-status');
    const node = document.getElementById('node');
    const geo = document.getElementById('location').value;

    vpnActive = !vpnActive;

    if (vpnActive) {
        btn.innerText = "CONNECTING...";
        try {
            await fetch(`${BACKEND}/vpn-toggle`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: "connect", location: geo })
            });
            status.innerText = `CONNECTED: ${geo.toUpperCase()}`;
            btn.innerText = "DISCONNECT";
            btn.style.background = "#ff4444";
            node.style.background = "#00f2ea";
        } catch (e) {
            alert("Backend Offline. Check PC.");
            vpnActive = false;
            btn.innerText = "CONNECT";
        }
    } else {
        await fetch(`${BACKEND}/vpn-toggle`, { method: 'POST', body: JSON.stringify({action: "disconnect"}) });
        status.innerText = "DISCONNECTED";
        btn.innerText = "CONNECT";
        btn.style.background = "#7a00ff";
        node.style.background = "#ff4444";
    }
};

// 2. Email Generation Logic
async function generateEmail() {
    const input = document.getElementById('mail-addr');
    try {
        const dRes = await fetch(`${MAIL_API}/domains`);
        const dData = await dRes.json();
        const address = `vlc_${Math.random().toString(36).substring(7)}@${dData["hydra:member"][0].domain}`;
        
        await fetch(`${MAIL_API}/accounts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ address, password: "password67" })
        });
        input.value = address;
        localStorage.setItem(address, "password67"); // PWAs use localStorage instead of chrome.storage
    } catch (e) { input.value = "OFFLINE"; }
}

document.getElementById('change-btn').onclick = generateEmail;
document.getElementById('copy-btn').onclick = () => {
    navigator.clipboard.writeText(document.getElementById('mail-addr').value);
    alert("Copied!");
};

window.onload = generateEmail;