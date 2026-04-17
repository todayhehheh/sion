document.addEventListener('DOMContentLoaded', () => {
    
    const blades = document.getElementById('fan-blades');
    const buttons = document.querySelectorAll('.fan-btn');
    const fanHead = document.getElementById('fan-head');
    const fanStation = document.getElementById('fan-station');
    const statusMsg = document.getElementById('status-msg');

    const speeds = {
        '0': { duration: 0, msg: '전원을 켜주세요!' },
        '1': { duration: 1.2, msg: '시원한 미풍이 불어옵니다' },
        '2': { duration: 0.6, msg: '약풍! 기분 좋은 바람이에요' },
        '3': { duration: 0.15, msg: '강풍! 정말 시원하네요!' }
    };

    let windInterval = null;

    // 시원한바람 파티클
    function createBreeze() {
        const span = document.createElement('span');
        span.className = 'breeze-text';
        span.innerText = '시원한바람';
        
        const rect = fanHead.getBoundingClientRect();
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;
        
        span.style.left = `${startX}px`;
        span.style.top = `${startY}px`;
        span.style.transform = 'translate(-50%, -50%) scale(0)';
        
        document.body.appendChild(span);

        const angle = (Math.random() - 0.5) * Math.PI * 0.8;
        const distance = window.innerHeight * 0.9;
        
        gsap.to(span, {
            scale: Math.random() * 1.5 + 0.8,
            x: Math.sin(angle) * distance,
            y: -Math.cos(angle) * distance,
            opacity: 0,
            duration: 2.5,
            ease: "power2.out",
            onComplete: () => span.remove()
        });
    }

    // 선풍기 버튼 인터랙션
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const speed = btn.getAttribute('data-speed');
            
            // 버튼 상태 전환
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const targetSpeed = speeds[speed];
            statusMsg.innerText = targetSpeed.msg;

            // 선풍기 회전 제어
            if (targetSpeed.duration === 0) {
                blades.style.animationDuration = '0s';
            } else {
                blades.style.animationDuration = `${targetSpeed.duration}s`;
            }

            // 부가 효과
            clearInterval(windInterval);
            if (speed !== '0') {
                const rate = 1200 / parseInt(speed);
                windInterval = setInterval(createBreeze, rate);

                // 강풍 진동
                if (speed === '3') {
                    document.body.classList.add('shake-active');
                } else {
                    document.body.classList.remove('shake-active');
                }
            } else {
                document.body.classList.remove('shake-active');
            }
        });
    });

});
