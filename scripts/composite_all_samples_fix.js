const { Jimp } = require('jimp');
const path = require('path');

async function compositeAllSamplesFix() {
    try {
        // 배경이 없는 로고 파일을 사용합니다.
        const logoPath = 'd:/lightsail/텐트깔끄미/images/텐트깔끄미 로고#1(배경없음).png';
        const logo = await Jimp.read(logoPath);

        // 로고 크기 조정 (배경 너비의 18% 정도로 설정)
        logo.resize({ w: 180 });

        const samples = [
            {
                bg: 'C:/Users/User/.gemini/antigravity/brain/d06d0b0a-2f81-40d6-bca2-7a59500fdfef/insta_card_bg_photo_no_logo_1775019287418.png',
                out: 'd:/lightsail/텐트깔끄미/images/카드뉴스_A_실사_최종_수정.png'
            },
            {
                bg: 'C:/Users/User/.gemini/antigravity/brain/d06d0b0a-2f81-40d6-bca2-7a59500fdfef/insta_card_bg_cute_no_logo_1775019492958.png',
                out: 'd:/lightsail/텐트깔끄미/images/카드뉴스_B_인포그래픽_최종_수정.png'
            }
        ];

        for (const item of samples) {
            console.log(`[*] Processing Fix: ${item.out}`);
            const background = await Jimp.read(item.bg);

            // composite() 함수는 기본적으로 PNG의 투명도(Alpha)를 지원합니다.
            background.composite(logo, 30, 30);

            await background.write(item.out);
        }

        console.log("[+] Fixed Samples with Transparent Logo created successfully!");

    } catch (err) {
        console.error("[-] Error during fixed composition:", err.message);
    }
}

compositeAllSamplesFix();
