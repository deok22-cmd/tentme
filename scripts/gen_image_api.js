require('dotenv').config();
async function listModels(apiKey) {
    const url = `https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`;

    console.log(`[*] API 키로 사용 가능한 모델 목록을 조회합니다...`);

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (response.ok) {
            console.log("[+] 사용 가능한 모델 목록:");
            data.models.forEach(m => console.log(`- ${m.name}`));
        } else {
            console.error("[-] 모델 목록 조회 실패:", response.status);
            console.error(JSON.stringify(data, null, 2));
        }
    } catch (err) {
        console.error("[-] 에러 발생:", err.message);
    }
}

// 테스트 실행
const API_KEY = process.env.GOOGLE_API_KEY || "YOUR_API_KEY_HERE";
listModels(API_KEY);
