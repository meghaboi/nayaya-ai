import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateLegalDraft = async (
  docType: string,
  caseDetails: any,
  additionalContext: string
): Promise<string> => {
  try {
    const prompt = `
      You are an expert Indian lawyer assisting in drafting legal documents.
      
      Task: Draft a "${docType}" for the following case details.
      
      Case Information:
      ${JSON.stringify(caseDetails, null, 2)}
      
      Additional Instructions/Context:
      ${additionalContext}
      
      Requirements:
      1. Use professional, court-compliant legal language applicable in Indian Courts (High Courts/Supreme Court/District Courts).
      2. Cite relevant sections of Indian laws (IPC, CrPC, CPC, Constitution, etc.) where applicable.
      3. Format the document clearly with placeholders like [DATE], [PLACE], [SIGNATURE] where specific info is missing.
      4. Ensure the tone is appropriate for a formal legal submission.
      5. Do not include markdown formatting like **bold** excessively, keep it looking like a clean legal draft.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        temperature: 0.4, // Lower temperature for more deterministic/formal output
      }
    });

    return response.text || "Failed to generate draft.";
  } catch (error) {
    console.error("Error generating draft:", error);
    throw error;
  }
};

export const analyzeDocuments = async (
  query: string,
  documentsContent: string[]
): Promise<string> => {
  try {
    // Combine document contents for context (Simulating RAG by stuffing context window)
    const context = documentsContent.join("\n\n---\n\n");
    
    const prompt = `
      You are a legal research assistant powered by AI. You have access to the following case documents/excerpts:

      <DOCUMENTS>
      ${context}
      </DOCUMENTS>

      User Query: "${query}"

      Instructions:
      1. Answer the query based strictly on the provided documents and general knowledge of Indian Law.
      2. If the answer is found in the documents, cite the specific part or document.
      3. If referencing specific laws, mention the Act and Section.
      4. Provide a concise, professional legal opinion or summary.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
       config: {
        thinkingConfig: { thinkingBudget: 2048 } // Use thinking for better analysis
      }
    });

    return response.text || "Could not analyze the request.";
  } catch (error) {
    console.error("Error analyzing documents:", error);
    return "An error occurred while analyzing the documents.";
  }
};

export const performLegalResearch = async (query: string): Promise<string> => {
  try {
    const prompt = `
      You are an expert Indian Legal Research Assistant.
      User Query: "${query}"

      Instructions:
      1. Provide a comprehensive answer citing relevant Indian Acts, Sections, and landmark Supreme Court/High Court judgments.
      2. Structure the answer clearly with headings.
      3. Maintain a professional, legal tone.
      4. If referencing case law, provide the citation if possible (e.g., AIR 2024 SC 123).
    `;
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
       config: {
        thinkingConfig: { thinkingBudget: 2048 }
      }
    });
    return response.text || "No results found.";
  } catch (error) {
    console.error("Error in research:", error);
    return "Unable to perform research at this time.";
  }
};

export const suggestNextSteps = async (caseDescription: string): Promise<string> => {
   try {
    const prompt = `
      Based on this case description: "${caseDescription}", suggest 3-5 immediate next legal steps or strategies a lawyer in India should take. Keep it brief and actionable.
    `;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text || "";
   } catch (e) {
       return "";
   }
}