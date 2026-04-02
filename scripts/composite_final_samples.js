const { Jimp } = require('jimp');
const path = require('path');

async function compositeFinalSamples() {
    try {
        // 새로 지정한 500px 투명 배경 로고를 사용합니다.
        const logoPath = 'd:/lightsail/텐트깔끄미/images/텐트깔끄미 로고_배경없음_500.png';
        const logo = await Jimp.read(logoPath);

        // 인스타그램 규격(1080px)에 맞춰 로고 크기를 조화롭게 조정 (너비 170px 내외)
        logo.resize({ w: 170 });

        const samples = [
            {
                bg: 'C:/Users/User/.gemini/antigravity/brain/d06d0b0a-2f81-40d6-bca2-7a59500fdfef/insta_card_bg_photo_v2_clean_1775020347427.png',
                out: 'd:/lightsail/텐트깔끄미/images/카드뉴스_1페이지_실사_신규.png'
            },
            {
                bg: 'C:/Users/User/.gemini/antigravity/brain/d06d0b0a-2f81-40d6-bca2-7a59500fdfef/insta_card_bg_cute_v2_clean_1775020367902.png',
                out: 'd:/lightsail/텐트깔끄미/images/카드뉴스_1페이지_인포그래픽_신규.png'
            }
        ];

        for (const item of samples) {
            console.log(`[*] Processing New Sample: ${item.out}`);
            const background = await Jimp.read(item.bg);

            // 좌측 상단 여백 35px로 설정하여 깔끔하게 배치
            background.composite(logo, 35, 35);

            await background.write(item.out);
        }

        console.log("[+] All NEW Samples with 500px Transparent Logo created successfully!");

    } catch (err) {
        console.error("[-] Error during final composition:", err.message);
    }
}

compositeFinalSamples();
