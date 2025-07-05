package com.example.leetcode.solver.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.example.leetcode.solver.model.SolutionResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Collections;
import java.util.Map;

@Service
public class AISolverService {

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Generates a LeetCode solution, explanation, and complexity analysis using the Gemini API.
     * This method conceptually incorporates RAG by crafting a detailed prompt that guides the LLM
     * to leverage its knowledge of common algorithms and data structures.
     *
     * @param problemDescription The detailed LeetCode problem description.
     * @return A SolutionResponse object containing the generated code, explanation, and complexity.
     * @throws Exception if there's an error during API call or response parsing.
     */
    public SolutionResponse generateSolution(String problemDescription) throws Exception {
        // --- Conceptual RAG Prompt Construction ---
        // This prompt guides the LLM to act as if it's retrieving and augmenting.
        // In a real RAG system, you'd fetch relevant documents from a vector DB here
        // and inject them into the prompt.
        String prompt = String.format(
                "You are an expert LeetCode solver and a highly skilled Java programmer. " +
                "Your task is to provide an efficient and complete Java solution for the following LeetCode problem. " +
                "Additionally, you must explain the time and space complexity and provide a detailed, step-by-step explanation of your solution logic. " +
                "Focus on optimal algorithms and data structures commonly used for such problems (e.g., dynamic programming, greedy, graph traversal, two-pointers, hash maps, sorting, etc.).\n\n" +
                "**LeetCode Problem:**\n%s\n\n" +
                "**Your Response Format:**\n" +
                "```java\n" +
                "// Complete Java code solution here\n" +
                "```\n\n" +
                "**Detailed Explanation:**\n" +
                "// Step-by-step explanation of the logic, including edge cases and reasoning.\n\n" +
                "**Time and Space Complexity:**\n" +
                "// Analysis of time complexity (e.g., O(N), O(N log N)) and space complexity (e.g., O(1), O(N)).",
                problemDescription
        );

        // Construct the payload for the Gemini API call
        Map<String, Object> part = Map.of("text", prompt);
        Map<String, Object> content = Map.of("parts", Collections.singletonList(part));
        Map<String, Object> payload = Map.of("contents", Collections.singletonList(content));

        // Define the API URL for Gemini 2.0 Flash
        String apiUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + geminiApiKey;

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(apiUrl))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(payload)))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

        if (response.statusCode() != 200) {
            System.err.println("Gemini API Error Response: " + response.body());
            throw new RuntimeException("Gemini API call failed with status " + response.statusCode() + ": " + response.body());
        }

        // Parse the JSON response from Gemini
        JsonNode rootNode = objectMapper.readTree(response.body());
        String generatedText = rootNode.at("/candidates/0/content/parts/0/text").asText();

        // Extract code, explanation, and complexity from the generated text
        // This parsing is crucial and might need refinement based on actual LLM output format
        String code = extractContent(generatedText, "```java", "```");
        String explanation = extractContent(generatedText, "**Detailed Explanation:**", "**Time and Space Complexity:**");
        String complexityAnalysis = extractContent(generatedText, "**Time and Space Complexity:**", null);

        return new SolutionResponse(code.trim(), explanation.trim(), complexityAnalysis.trim());
    }

    /**
     * Helper method to extract content between two markers.
     * Handles cases where endMarker might be null (for the last section).
     */
    private String extractContent(String fullText, String startMarker, String endMarker) {
        int startIndex = fullText.indexOf(startMarker);
        if (startIndex == -1) {
            return ""; // Marker not found
        }
        startIndex += startMarker.length();

        int endIndex = fullText.length();
        if (endMarker != null) {
            int tempEndIndex = fullText.indexOf(endMarker, startIndex);
            if (tempEndIndex != -1) {
                endIndex = tempEndIndex;
            }
        }
        return fullText.substring(startIndex, endIndex).trim();
    }
}