package com.example.leetcode.solver.controller;

import com.example.leetcode.solver.model.ProblemRequest;
import com.example.leetcode.solver.model.SolutionResponse;
import com.example.leetcode.solver.service.AISolverService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class SolverController {

    @Autowired
    private AISolverService aiSolverService;

    /**
     * Endpoint to receive a LeetCode problem request and return an AI-generated solution.
     * @param request Contains the problem URL/ID or description.
     * @return ResponseEntity with SolutionResponse or error.
     */
    @PostMapping("/solve")
    public ResponseEntity<?> solveProblem(@RequestBody ProblemRequest request) {
        if ((request.getProblemUrl() == null || request.getProblemUrl().isEmpty()) &&
            (request.getProblemDescription() == null || request.getProblemDescription().isEmpty())) {
            return ResponseEntity.badRequest().body("Problem URL/ID or Problem Description must be provided.");
        }

        try {
            // In a real app, LeetCodeProblemFetcherService would fetch details from URL if provided.
            // For this demo, we'll pass the description directly or use a placeholder if URL is given.
            String problemContent = request.getProblemDescription();
            if (problemContent == null || problemContent.isEmpty()) {
                // This is where you'd integrate with a LeetCode problem fetching mechanism.
                // For now, let's just use the URL as a placeholder for the problem context.
                problemContent = "Problem ID/URL: " + request.getProblemUrl() + "\n\n" +
                                 "Please provide a detailed description of the problem if you want a specific solution.";
                System.out.println("No problem description provided, using URL as context: " + problemContent);
            }


            SolutionResponse solution = aiSolverService.generateSolution(problemContent);
            return ResponseEntity.ok(solution);
        } catch (Exception e) {
            System.err.println("Error in SolverController: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                 .body("Error generating solution: " + e.getMessage());
        }
    }
}