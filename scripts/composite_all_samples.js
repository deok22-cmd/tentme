const { Jimp } = require('jimp');
const path = require('path');

async function compositeAllSamples() {
    try {
        const logoPath = 'd:/lightsail/텐트깔끄미/images/텐트깔끄미 로고 오리지날.png';
        const logo = await Jimp.read(logoPath);
        logo.resize({ w: 160 }); // 로고 너비 160px로 고정

        const samples = [
            {
                bg: 'C:/Users/User/.gemini/antigravity/brain/d06d0b0a-2f81-40d6-bca2-7a59500fdfef/insta_card_bg_photo_no_logo_1775019287418.png',
                out: 'd:/lightsail/텐트깔끄미/images/카드뉴스_A_실사_최종.png'
            },
            {
                bg: 'C:/Users/User/.gemini/antigravity/brain/d06d0b0a-2f81-40d6-bca2-7a59500fdfef/insta_card_bg_cute_no_logo_1775019492958.png',
                out: 'd:/lightsail/텐트깔끄미/images/카드뉴스_B_인포그래픽_최종.png'
            }
        ];

        for (const item of samples) {
            console.log(`[*] Processing: ${item.out}`);
            const background = await Jimp.read(item.bg);
            background.composite(logo, 30, 30);
            await background.write(item.out);
        }

        console.log("[+] All card news covers with official logo created successfully!");

    } catch (err) {
        console.error("[-] Error during composition:", err.message);
    }
}

compositeAllSamples();
