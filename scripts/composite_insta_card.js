const { Jimp } = require('jimp');
const path = require('path');

async function compositeInstaCard() {
    try {
        const bgPath = 'C:/Users/User/.gemini/antigravity/brain/d06d0b0a-2f81-40d6-bca2-7a59500fdfef/insta_card_bg_photo_no_logo_1775019287418.png';
        const logoPath = 'd:/lightsail/텐트깔끄미/images/텐트깔끄미 로고 오리지날.png';
        const outputPath = 'd:/lightsail/텐트깔끄미/images/카드뉴스_1페이지_실사_최종.png';

        console.log(`[*] Opening Background: ${bgPath}`);
        const background = await Jimp.read(bgPath);

        console.log(`[*] Opening Official Logo: ${logoPath}`);
        const logo = await Jimp.read(logoPath);

        // 1. 로고 크기 조정 (배경 너비의 15% 정도로 조금 더 작게)
        const targetLogoWidth = 160;
        logo.resize({ w: targetLogoWidth });

        // 2. 로고 합성 (좌측 상단, 여백 30px)
        background.composite(logo, 30, 30);

        // 3. 결과 저장
        await background.write(outputPath);
        console.log(`[+] Official Logo Composite Success: ${outputPath}`);

    } catch (err) {
        console.error("[-] Error during composition:", err.message);
    }
}

compositeInstaCard();
