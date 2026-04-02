const { Jimp } = require('jimp');
const path = require('path');

async function createThumbnail() {
    try {
        const bgPath = path.join(__dirname, '../images/패슬로우_아이테르_원본.png');
        const logoPath = path.join(__dirname, '../images/텐트깔끄미 로고#1(배경없음).png');
        const outputPath = path.join(__dirname, '../images/패슬로우_아이테르_썸네일_v2_final.png');

        console.log(`[*] Opening Background: ${bgPath}`);
        const background = await Jimp.read(bgPath);

        console.log(`[*] Opening Logo: ${logoPath}`);
        const logo = await Jimp.read(logoPath);

        // 1. 배경을 1000x1000 정사각형으로 맞춤 (Center Crop)
        background.cover({ w: 1000, h: 1000 });

        // 2. 로고 크기 조정 (배경 너비의 18% 정도로 축소)
        const targetLogoWidth = 180; // 1000px의 18%
        logo.resize({ w: targetLogoWidth });

        // 3. 로고 합성 (좌측 상단, 여백 40px)
        background.composite(logo, 40, 40);

        // 4. 결과 저장
        await background.write(outputPath);
        console.log(`[+] Thumbnail created successfully at: ${outputPath}`);

    } catch (err) {
        console.error("[-] Error during composition:", err.message);
        console.error(err.stack);
    }
}

createThumbnail();
