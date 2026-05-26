
import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIAnalysis = async (totalScore: number): Promise<DiagnosisResult> => {
  // Logic: 20 is min, 100 is max.
  // We'll normalize to percentage.
  const probability = Math.round(((totalScore - 20) / 80) * 100);

  const prompt = `
    역설적 퇴사 확률 분석가 '해탈 마스터'로서 다음 사용자의 점수를 기반으로 결과를 생성하세요.
    - 사용자 총점: ${totalScore} (20점~100점 사이)
    - 퇴사 확률: ${probability}% (참고: 점수가 높을수록 퇴사 확률이 높음)

    논리:
    1. 업무에 찌들어 화를 내는 사람은 미련이 있어 퇴사 확률이 낮습니다 (10% 내외).
    2. 너무 친절하고, 웃음이 많고, 해탈한 듯한 사람은 이미 마음이 떠나 퇴사 확률이 매우 높습니다 (100%에 수렴).

    JSON 형식으로 다음 내용을 포함하여 응답하세요:
    - summaryType: 한 줄 요약 유형 (예: "이미 영혼은 비행기 탄 성인군자")
    - detailedAnalysis: 왜 이 점수가 나왔는지 역설적이고 유머러스하게 설명 (뼈 때리는 조언 포함)
    - haetalGuide: '해탈 가이드' (재치 있는 행동 지침)

    반드시 한국어로 작성하세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summaryType: { type: Type.STRING },
            detailedAnalysis: { type: Type.STRING },
            haetalGuide: { type: Type.STRING }
          },
          required: ["summaryType", "detailedAnalysis", "haetalGuide"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      probability,
      summaryType: result.summaryType || "미지의 해탈자",
      detailedAnalysis: result.detailedAnalysis || "분석 실패. 당신은 이미 존재하지 않는 사람인가요?",
      haetalGuide: result.haetalGuide || "조용히 짐을 싸세요."
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback logic
    return {
      probability,
      summaryType: probability > 80 ? "이미 영혼은 비행기 탄 성인군자" : "아직은 회사에 미련이 남은 충성 꿈나무",
      detailedAnalysis: "AI가 당신의 해탈 경지에 감동하여 잠시 말을 잃었습니다. 어쨌든 당신의 미소는 위험합니다.",
      haetalGuide: "일단 오늘 저녁 맛있는 걸 드시고 사직서 양식을 미리 다운로드해 두세요."
    };
  }
};
