class Phone {
    constructor(phoneContainer, phoneNumber) {
        this.on = false;
        this.battery = 100;
        this.draft = "";
        this.sentHistory = [];
        this.inbox = [];
        this.otherPhone = null;
        this.phoneContainer = phoneContainer;
        this.phoneNumber = phoneNumber;
        this.currentScreen = 'menu'; 
    }

    consumeBattery(amount) {
        if (this.battery <= 0) {
            this.battery = 0;
            this.turnOff();
            alert(`Phone ${this.phoneNumber} đã sập nguồn!`);
            return false;
        }
        this.battery -= amount;
        if (this.battery <= 0) {
            this.battery = 0;
            this.turnOff();
        }
        return true;
    }

    setReceiver(otherPhoneObj) {
        this.otherPhone = otherPhoneObj;
    }

    draw() {
        let screenContent = "";


        if (!this.on) {
            screenContent = `<button id="btn-on-${this.phoneNumber}" class="btn">On</button>`;
        } else if (this.currentScreen === 'menu') {
            screenContent = `
                <button id="soan-tin-${this.phoneNumber}" class="btn">Soạn tin nhắn</button>
                <button id="gui-tin-${this.phoneNumber}" class="btn">Gửi tin nhắn</button>
                <button id="tin-gui-${this.phoneNumber}" class="btn">Tin đã gửi (${this.sentHistory.length})</button>
                <button id="tin-den-${this.phoneNumber}" class="btn">Tin nhắn đến (${this.inbox.length})</button>
                <button id="sac-pin-${this.phoneNumber}" class="btn">Sạc pin</button>
                <button id="btn-off-${this.phoneNumber}" class="btn">Off</button>
            `;
        } else if (this.currentScreen === 'inbox') {
            screenContent = `
                <div class="msg-display">
                    <h3>Hòm thư đến</h3>
                    <ul class="msg-list">
                        ${this.inbox.map(msg => `<li>${msg}</li>`).join('') || "<li>Trống</li>"}
                    </ul>
                    <button id="back-to-menu-${this.phoneNumber}" class="btn">Quay lại</button>
                </div>
            `;
        } else if (this.currentScreen === 'sent') {
            screenContent = `
                <div class="msg-display">
                    <h3>Hộp thư đi</h3>
                    <ul class="msg-list">
                        ${this.sentHistory.map(msg => `<li>${msg}</li>`).join('') || "<li>Trống</li>"}
                    </ul>
                    <button id="back-to-menu-${this.phoneNumber}" class="btn">Quay lại</button>
                </div>
            `;
        }

        let html = `
            <div class="phone-wrapper">
                <section class="phone-container">
                    <h2 class="phone-title">Phone ${this.phoneNumber}</h2>
                    <div class="phone-case">
                        <div class="screen">
                            <header class="status-bar">
                                <span id="showOnOff-${this.phoneNumber}">${this.on ? "ON" : "OFF"}</span>
                                <span class="battery-level">${this.battery}%</span>
                            </header>
                            <main class="function-center">
                                ${screenContent}
                            </main>
                        </div>
                    </div>
                </section>
            </div>
        `;

        document.getElementById(this.phoneContainer).innerHTML = html;
        this.bindEvents();
    }

    bindEvents() {
        const setClick = (id, fn) => {
            let el = document.getElementById(`${id}-${this.phoneNumber}`);
            if (el) el.onclick = fn;
        };

        setClick("btn-on", () => this.turnOn());
        setClick("btn-off", () => this.turnOff());
        setClick("soan-tin", () => this.soanTin());
        setClick("gui-tin", () => this.guiTin());
        setClick("tin-gui", () => this.showSent());
        setClick("tin-den", () => this.showInbox());
        setClick("sac-pin", () => this.sacPin());
        setClick("back-to-menu", () => this.backToMenu());
    }

    turnOn() {
        if (this.battery <= 0) return alert("Pin yếu, hãy sạc!");
        this.on = true;
        this.currentScreen = 'menu';
        this.draw();
    }

    turnOff() {
        this.on = false;
        this.draw();
    }

    soanTin() {
        if (!this.consumeBattery(1)) return;
        let content = prompt(`Soạn tin nhắn:`);
        if (content) {
            this.draft = content;
            alert("Đã lưu nháp!");
        }
        this.draw();
    }

    guiTin() {
        if (!this.draft) return alert("Chưa có tin nhắn nháp!");
        if (!this.consumeBattery(2)) return;
        this.sentHistory.push(this.draft);
        this.otherPhone.receive(this.draft, this.phoneNumber);
        this.draft = "";
        alert("Gửi thành công!");
        this.draw();
    }

    receive(msg, fromNumber) {
        this.inbox.push(`P${fromNumber}: ${msg}`);
        if (this.on) this.draw();
    }

    showSent() {
        if (!this.consumeBattery(1)) return;
        this.currentScreen = 'sent';
        this.draw();
    }

    showInbox() {
        if (!this.consumeBattery(1)) return;
        this.currentScreen = 'inbox';
        this.draw();
    }

    backToMenu() {
        this.currentScreen = 'menu';
        this.draw();
    }

    sacPin() {
        if (this.battery >= 100) return alert("Pin đầy!");
        if (this.chargingInterval) return;
        
        this.chargingInterval = setInterval(() => {
            if (this.battery < 100) {
                this.battery++;
                this.draw();
            } else {
                clearInterval(this.chargingInterval);
                this.chargingInterval = null;
            }
        }, 100);
    }
}